import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { Button, Card, Container, Form } from "react-bootstrap";
import { FaCompactDisc, FaSignInAlt } from "react-icons/fa";
import "./AccountPages.css";

const Login = (props) => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const onEmailChange = e => {
        const email = e.target.value;
        setEmail(email);
    }

    const onPasswordChange = e => {
        const password = e.target.value;
        setPassword(password);
    }

    const login = () => {
        props.login({ email, password });
        navigate("/albums");
    }

    return (
        <Container className="auth-page">
            <Card className="auth-card">
                <Card.Body className="auth-card-body">
                    <header className="auth-card-heading">
                        <span className="auth-icon" aria-hidden="true">
                            <FaCompactDisc />
                        </span>
                        <span className="auth-eyebrow">WELCOME BACK</span>
                        <h1 className="auth-title">Sign in to your account</h1>
                        <p className="auth-description">
                            Pick up where your music journey left off.
                        </p>
                    </header>
                    <Form className="auth-form">
                        <Form.Group className="mb-3" controlId="login-email">
                            <Form.Label>Email</Form.Label>
                            <Form.Control
                                type="email"
                                name="email"
                                autoComplete="email"
                                placeholder="Enter email"
                                value={email}
                                onChange={onEmailChange}
                            />
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="login-password">
                            <Form.Label>Password</Form.Label>
                            <Form.Control
                                type="password"
                                name="password"
                                autoComplete="current-password"
                                placeholder="Enter password"
                                value={password}
                                onChange={onPasswordChange}
                            />
                        </Form.Group>
                    </Form>
                    <Button className="auth-submit" onClick={login}>
                        <FaSignInAlt aria-hidden="true" />
                        Login
                    </Button>
                    <p className="auth-footer">
                        New to PlaybackJournal? <Link to="/signup/">Create an account</Link>
                    </p>
                </Card.Body>
            </Card>
        </Container>
    );
}

export default Login;