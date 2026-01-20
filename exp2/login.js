export default function login(){
    return `
        <form action="/submit" method="post">
            <input type="text" name="username" placeholder="Username" /><br>
            <input type="password" name="password" placeholder="Password" /><br>
            <button type="submit">Login</button>
        </form>
    `;
}