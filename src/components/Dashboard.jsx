import { useContext, useState, useEffect } from "react";
import { AuthContext }
    from "../context/AuthContext";
import { Button, Card, Input, Typography } from "antd";

export default function Dashboard() {
    const { user, balance, setBalance, logout } = useContext(AuthContext);
    const [amount, setAmount] = useState("");
    const [error, setError] = useState("");

    const deposit = () => {
        const money = Number(amount);
        if (money > 0) {
            setBalance(balance + money);
            setError("");
            setAmount("");
        } else {
            setError("Lütfen geçerli bir tutar girin.");
        }
    };

    const withdraw = () => {
        const money = Number(amount);
        if (money <= 0) {
            setError("Lütfen geçerli bir tutar girin.");
        } else if (balance >= money) {
            setBalance(balance - money);
            setError("");
            setAmount("");
        } else {
            setError(" Yetersiz bakiye");
        }
    };


    useEffect(() => {
        if (error) {
            setError("");
        }
    }, [amount]);

    return (
        <Card title=" X Bankası" style={{ width: 400, margin: "100px auto" }}>

            <Typography.Text strong>Bakiye: {balance} ₺</Typography.Text>

            <Input
                style={{ marginTop: 10 }}
                type="number"
                placeholder="Tutar"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
            />

            <Button block type="primary" onClick={deposit} style={{ marginTop: 10 }}>
                Para Yatır
            </Button>

            <Button block type="primary" onClick={withdraw} style={{ marginTop: 5 }}>
                Para Çek
            </Button>



            {error && (
                <div style={{ color: "red", marginTop: 10, fontWeight: "bold" }}>
                    {error}
                </div>
            )}

            <Button type="link" onClick={logout} style={{ marginTop: 20 }}>
                Çıkış Yap
            </Button>
        </Card>
    );
}
