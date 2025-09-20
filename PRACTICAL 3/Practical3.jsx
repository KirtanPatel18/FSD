import { useState, useEffect } from "react";

export default function Practical3(){
    const [dateTime, setDateTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(()=> {
            setDateTime(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return(
        <div style={styles.container}>
            <h1>Welcome to CHARUSAT!!!</h1>
            <h2>Current Date and Time:</h2>
            <p>{dateTime.toLocaleString()}</p>
        </div>
    );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "0",
    fontFamily: "Arial, sans-serif",
    background: "linear-gradient(135deg, #3c0381ff 0%, #2e7891ff 100%)",
    minHeight: "100vh",
    padding: "50px 20px",
    color: "#da4545ff",
  },
};