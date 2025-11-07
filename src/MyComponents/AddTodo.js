import React, { useState } from 'react';

function AddTodo({ addTodo }) {
    const [title, setTitle] = useState("");
    const [desc, setDesc] = useState("");

    const submit = (e) => {
        e.preventDefault();
        if (!title || !desc) {
            alert("Title or Description cannot be blank");
            return;
        }
        addTodo(title, desc);
        setTitle("");
        setDesc("");
    };

    return (
        <div className="container my-3">
            <h3 className="text-center mb-4">Add a Todo</h3>
            <form onSubmit={submit}>
                <div className="mb-3">
                    <label htmlFor="title" className="form-label fw-semibold">Todo Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="form-control"
                        id="title"
                        placeholder="Enter title"
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="desc" className="form-label fw-semibold">Todo Description</label>
                    <textarea
                        value={desc}
                        onChange={(e) => setDesc(e.target.value)}
                        className="form-control"
                        id="desc"
                        placeholder="Enter description"
                    ></textarea>
                </div>
                <button type="submit" className="btn btn-dark w-100">Add Todo</button>
            </form>
        </div>
    );
}

export default AddTodo;
