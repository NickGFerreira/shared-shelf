import { Link } from 'react-router'

function About() {
    return (
        <section>
            <div style={{padding: 30, fontSize: 30, textAlign: "start"}}>
                <h2>About</h2>
                <p>Shared Shelf was created as a fun solution to choice paralysis in a way that encourages community contributions and allows people to attach personal reviews.</p>
                <br />
                <h2>How does Shared Shelf work?</h2>
                <p>Shared Shelf is inspired by <a href="https://littlefreelibrary.org/">Little Free Library</a> in the sense that you "take" a movie that you plan to watch, and then "leave" a movie that you'd like other people to see. </p>
                
            </div>
        </section>
    )
}

export default About