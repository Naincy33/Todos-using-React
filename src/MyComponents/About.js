import React from 'react';

function About() {
    return (
        <div className="container my-5">
            <h2>About This App</h2>
            <p>
                This is a simple Todo List React application made using React Router and Bootstrap.
                You can add, delete, and persist todos using your browser’s local storage.
            </p>
            <p className="text-muted">
                Made with ❤️ by Choti
            </p>
        </div>
    );
}

export default About;
