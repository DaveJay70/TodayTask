import React from "react";

export default function Post() {
    return (
        <div>
            <h2>Create Post</h2>
            <form>
                <div className="mb-3">
                    <label>Title</label>
                    <input type="text" className="form-control" placeholder="Enter Title" />
                </div>
                <div className="mb-3">
                    <label>Content</label>
                    <textarea className="form-control" placeholder="Enter Content" />
                </div>
                <button type="submit" className="btn btn-primary">Submit</button>
            </form>

        </div>
    )
}