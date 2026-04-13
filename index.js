const server = require("express");
// const jwt = require("jsonwebtoken");
// const bcrypt =require("bcryptjs");
const cors =require("cors");

const app = server();
app.use(cors());
app.use(server.json());

app.get( "/home" ,(req,res)=>{
    res.send(" hello ");
}); 


app.listen(5000,()=>{
    console.log("app is running  in http://localhost:5000");
}); 

app.get( "/login" ,(req,res)=>{
    res.send(" its working  ");
}); 
 



// REGISTER
router.post("/register", async (req, res) => {
    const { email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    try {
        const pool = await sql;
        await pool.request()
            .input("email", email)
            .input("password", hashedPassword)
            .query("INSERT INTO Users (email, password) VALUES (@email, @password)");

        res.json({ message: "User registered" });
    } catch (err) {
        res.status(400).json({ error: "User already exists" });
    }
});


// login
router.post("/login", async (req, res) => {
    const { email, password } = req.body;

    const pool = await sql;
    const result = await pool.request()
        .input("email", email)
        .query("SELECT * FROM Users WHERE email = @email");

    const user = result.recordset[0];

    if (!user) {
        return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
        { id: user.id, email: user.email },
        "secretkey",
        { expiresIn: "1h" }
    );

    res.json({ token });
});

module.exports = router;




