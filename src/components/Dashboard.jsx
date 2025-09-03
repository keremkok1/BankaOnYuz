import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { Button, Card, Input, Typography } from "antd";

export default function Dashboard() {
    const { user, balance, setBalance, logout } = useContext(AuthContext);
    const [amount, setAmount] = useState("");
    const [error, setError] = useState("");

    const deposit = async () => {
        const money = Number(amount);
        if (money > 0) {
            try {
                const response = await fetch("https://localhost:7233/api/User/deposit?id=" + user.id + "&amount=" + money, {
                    method: "POST",
                });

                if (!response.ok) throw new Error("Para yatırma başarısız");
                const updatedUser = await response.json();
                setBalance(updatedUser.balance);
                setError("");
                setAmount("");
            } catch (err) {
                setError(err.message);
            }
        } else {
            setError("Lütfen geçerli bir tutar girin.");
        }
    };

    const withdraw = async () => {
        const money = Number(amount);
        if (money <= 0) {
            setError("Lütfen geçerli bir tutar girin.");
        } else {
            try {
                const response = await fetch("https://localhost:7233/api/User/withdraw?id=" + user.id + "&amount=" + money, {
                    method: "POST",
                });

                if (!response.ok) {
                    const errText = await response.text();
                    throw new Error(errText || "Para çekme başarısız");
                }
                const updatedUser = await response.json();
                setBalance(updatedUser.balance);
                setError("");
                setAmount("");
            } catch (err) {
                setError(err.message);
            }
        }
    };

    useEffect(() => {
        if (error) {
            const timer = setTimeout(() => {
                setError("");
            }, 3000); // hata mesajı 3 saniye ekranda kalsın

            return () => clearTimeout(timer); // component unmount olursa timer'ı temizle
        }
    }, [error]);


    return (
        <Card title="X Bankası" style={{ width: 400, margin: "100px auto" }}>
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
