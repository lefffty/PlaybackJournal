import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Alert, Button, Card, Form } from "react-bootstrap";
import { FaKey, FaLock, FaShieldAlt } from "react-icons/fa";

import UserService from "../../services/UserService";
import "./Password.css";

const Password = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        current_password: "",
        new_password: "",
    });
    const [errors, setErrors] = useState({
        current_password: "",
        new_password: "",
    });
    const [apiError, setApiError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const token = localStorage.getItem("auth_token");
    const isAuthenticated = token && token !== "";

    const validate = () => {
        const newErrors = { current_password: "", new_password: "" };
        if (!formData.current_password) {
            newErrors.current_password = "Enter current_password";
        }
        if (!formData.new_password) {
            newErrors.new_password = "Enter new_password";
        }
        return newErrors;
    };

    const handleFieldChange = (field) => (e) => {
        setFormData((prev) => ({ ...prev, [field]: e.target.value }));
        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: "" }));
        }
        if (apiError) setApiError("");
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setApiError("");

        const validationErrors = validate();
        setErrors(validationErrors);

        const hasErrors = Object.values(validationErrors).some(Boolean);
        if (hasErrors) return;

        setSubmitting(true);
        UserService.setPassword(formData)
            .then(() => {
                navigate(-1);
            })
            .catch((err) => {
                setApiError(err.toString());
            })
            .finally(() => {
                setSubmitting(false);
            });
    };

    if (!isAuthenticated) {
        return (
            <div className="password-page">
                <div className="password-page__container">
                    <Alert
                        variant="warning"
                        data-testid="password-form-unauthorized"
                    >
                        You are not logged in. Please{" "}
                        <Link to="/login/">login</Link>.
                    </Alert>
                </div>
            </div>
        );
    }

    return (
        <div className="password-page">
            <div className="password-page__container">
                <Card className="password-card" data-testid="password-card">
                    <div className="password-card__header">
                        <span className="password-card__icon">
                            <FaShieldAlt />
                        </span>
                        <div>
                            <h1 className="password-card__title">
                                Set new password
                            </h1>
                            <p className="password-card__subtitle">
                                Обновите пароль вашей учётной записи
                            </p>
                        </div>
                    </div>

                    {apiError && (
                        <Alert
                            variant="danger"
                            dismissible
                            onClose={() => setApiError("")}
                            className="password-card__api-error"
                            data-testid="password-form-api-error"
                        >
                            {apiError}
                        </Alert>
                    )}

                    <Card.Body className="password-card__body">
                        <Form
                            onSubmit={handleSubmit}
                            className="password-form"
                        >
                            <Form.Group className="password-form__group">
                                <Form.Label
                                    className="password-form__label"
                                    htmlFor="current-password"
                                >
                                    <FaLock className="password-form__label-icon" />
                                    Current password
                                </Form.Label>
                                <Form.Control
                                    id="current-password"
                                    type="password"
                                    value={formData.current_password}
                                    onChange={handleFieldChange(
                                        "current_password"
                                    )}
                                    isInvalid={!!errors.current_password}
                                    data-testid="password-current-input"
                                />
                                <Form.Control.Feedback type="invalid">
                                    {errors.current_password}
                                </Form.Control.Feedback>
                            </Form.Group>

                            <Form.Group className="password-form__group">
                                <Form.Label
                                    className="password-form__label"
                                    htmlFor="new-password"
                                >
                                    <FaKey className="password-form__label-icon" />
                                    New password
                                </Form.Label>
                                <Form.Control
                                    id="new-password"
                                    type="password"
                                    value={formData.new_password}
                                    onChange={handleFieldChange("new_password")}
                                    isInvalid={!!errors.new_password}
                                    data-testid="password-new-input"
                                />
                                <Form.Control.Feedback type="invalid">
                                    {errors.new_password}
                                </Form.Control.Feedback>
                                <p className="password-form__hint">
                                    Используйте надёжный пароль, который не
                                    применяли ранее
                                </p>
                            </Form.Group>

                            <div className="password-form__actions">
                                <Button
                                    type="submit"
                                    disabled={submitting}
                                    className="password-form__submit"
                                    data-testid="password-submit-btn"
                                >
                                    Submit
                                </Button>
                            </div>
                        </Form>
                    </Card.Body>
                </Card>
            </div>
        </div>
    );
};

export default Password;