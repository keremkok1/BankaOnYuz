import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { Button, Input, Card } from "antd";

export default function Login() {
    const { login } = useContext(AuthContext);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = async () => {

        const success = await login(username, password);
        console.log("Login result:", success);

        if (success === false) {
            setError("Kullanıcı adı veya şifre yanlış");
        } else {
            setError("");
        }
    };

    return (
        <Card title="Giriş Yap" style={{ width: 300, margin: "100px auto" }}>
            <Input
                placeholder="Kullanıcı Adı"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={{ marginBottom: 10 }}
            />
            <Input.Password
                placeholder="Şifre"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            {error && <p style={{ color: "red", marginTop: 10 }}>{error}</p>}
            <Button type="primary" block onClick={handleLogin} style={{ marginTop: 10 }}>
                Giriş Yap
            </Button>
        </Card>
    );
}
