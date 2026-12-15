import React, { useState } from "react";
import { Button, Card, Container, Form } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { FaUserPlus } from "react-icons/fa";
import "./AccountPages.css";


const SignUp = (props) => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const signup = () => {
        props.signup({
            email: email,
            first_name: firstName,
            last_name: lastName,
            username: username,
            password: password
        });
        navigate('/login');
    }

    const onEmailChange = e => {
        const email = e.target.value;
        setEmail(email)
    }

    const onUsernameChange = e => {
        const username = e.target.value;
        setUsername(username);
    }

    const onPasswordChange = e => {
        const password = e.target.value;
        setPassword(password);
    }

    const onFirstNameChange = e => {
        const firstName = e.target.value;
        setFirstName(firstName);
    }

    const onLastNameChange = e => {
        const lastName = e.target.value;
        setLastName(lastName);
    }

    return (
        <Container className="auth-page">
            <Card className="auth-card">
                <Card.Body className="auth-card-body">
                    <header className="auth-card-heading">
                        <span className="auth-icon" aria-hidden="true">
                            <FaUserPlus />
                        </span>
                        <span className="auth-eyebrow">JOIN THE COMMUNITY</span>
                        <h1 className="auth-title">Create your account</h1>
                        <p className="auth-description">
                            Keep track of the music that stays with you.
                        </p>
                    </header>
                    <Form className="auth-form">
                        <Form.Group className="mb-3" controlId="signup-email">
                            <Form.Label>Email</Form.Label>
                            <Form.Control
                                type="email"
                                name="email"
                                autoComplete="email"
                                value={email}
                                placeholder="Enter email"
                                onChange={onEmailChange}
                            />
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="signup-first-name">
                            <Form.Label>First name</Form.Label>
                            <Form.Control
                                type="text"
                                name="first_name"
                                autoComplete="given-name"
                                value={firstName}
                                placeholder="Enter first name"
                                onChange={onFirstNameChange}
                            />
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="signup-last-name">
                            <Form.Label>Last name</Form.Label>
                            <Form.Control
                                type="text"
                                name="last_name"
                                autoComplete="family-name"
                                value={lastName}
                                placeholder="Enter last name"
                                onChange={onLastNameChange}
                            />
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="signup-username">
                            <Form.Label>Username</Form.Label>
                            <Form.Control
                                type="text"
                                name="username"
                                autoComplete="username"
                                value={username}
                                placeholder="Enter username"
                                onChange={onUsernameChange}
                            />
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="signup-password">
                            <Form.Label>Password</Form.Label>
                            <Form.Control
                                type="password"
                                name="password"
                                autoComplete="new-password"
                                value={password}
                                placeholder="Enter password"
                                onChange={onPasswordChange}
                            />
                        </Form.Group>
                    </Form>
                    <Button className="auth-submit" onClick={signup}>
                        <FaUserPlus aria-hidden="true" />
                        Sign up
                    </Button>
                    <p className="auth-footer">
                        Already have an account? <Link to="/login/">Log in</Link>
                    </p>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default SignUp;