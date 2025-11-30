"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  
  // New State for Edit Logic
  const [editingId, setEditingId] = useState(null); 

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const res = await fetch("/api/notes");
      const data = await res.json();
      if (Array.isArray(data)) {
        setNotes(data);
      } else {
        setNotes([]);
      }
    } catch (error) {
      console.log("Error:", error);
      setNotes([]);
    }
  };

  // --- HANDLE SUBMIT (CREATE + EDIT DONO YAHAN HAIN) ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title) return alert("Title likhna zaroori hai!");

    setLoading(true);

    try {
      if (editingId) {
        // === UPDATE MODE (PUT) ===
        const res = await fetch(`/api/notes/${editingId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, description }),
        });
        
        if (res.ok) {
            setEditingId(null); // Edit mode khatam
            alert("Updated Successfully!");
        }

      } else {
        // === CREATE MODE (POST) ===
        const res = await fetch("/api/notes", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, description }),
        });
      }

      // Common cleanup
      setTitle("");
      setDescription("");
      fetchNotes(); // List refresh karo

    } catch (error) {
      console.log("Error saving:", error);
    } finally {
      setLoading(false);
    }
  };

  // --- DELETE LOGIC ---
  const handleDelete = async (id) => {
    if (!confirm("Pakka delete karna hai?")) return;

    try {
      const res = await fetch(`/api/notes/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        // List update karo (filter use karke taake refresh na karna pare)
        setNotes(notes.filter((note) => note._id !== id));
      }
    } catch (error) {
      console.log("Error deleting:", error);
    }
  };

  // --- EDIT BUTTON LOGIC ---
  const handleEdit = (note) => {
    // 1. Upar form mein data wapis bhar do
    setTitle(note.title);
    setDescription(note.description);
    // 2. ID save karlo taake Submit function ko pata ho ke update karna hai
    setEditingId(note._id);
    // 3. User ko upar bhejo
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>My Notes App</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: "20px", border: "2px solid #333", padding: "20px" }}>
        <h3>{editingId ? "Edit Note" : "Add New Note"}</h3>
        
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ display: "block", width: "100%", marginBottom: "10px", padding: "8px" }}
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ display: "block", width: "100%", marginBottom: "10px", padding: "8px" }}
        ></textarea>
        
        <button type="submit" disabled={loading} style={{ padding: "10px 20px", background: "black", color: "white" }}>
          {loading ? "Processing..." : (editingId ? "Update Note" : "Add Note")}
        </button>
        
        {/* Cancel Edit Button */}
        {editingId && (
            <button 
                type="button" 
                onClick={() => { setEditingId(null); setTitle(""); setDescription(""); }}
                style={{ marginLeft: "10px" }}
            >
                Cancel Edit
            </button>
        )}
      </form>

      <hr />

      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        {notes.length === 0 ? <p>No notes found.</p> : null}

        {notes.map((singleNote) => (
          <div 
            key={singleNote._id} 
            style={{ border: "1px solid #ccc", padding: "15px", width: "250px", borderRadius: "8px" }}
          >
            <h3 style={{ marginTop: 0 }}>{singleNote.title}</h3>
            <p>{singleNote.description}</p>
            
            <div style={{ display: "flex", gap: "10px" }}>
                <button onClick={() => handleDelete(singleNote._id)} style={{background: "red", color: "white", border: "none", padding: "5px"}}>Delete</button>
                <button onClick={() => handleEdit(singleNote)} style={{background: "blue", color: "white", border: "none", padding: "5px"}}>Edit</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}