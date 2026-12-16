import { useEffect, useRef, useState } from "react";
import { Alert, Button, Card } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { FaCloudUploadAlt, FaUserCircle } from "react-icons/fa";

import UserService from "../../services/UserService";
import "./Avatar.css";

const Avatar = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem("auth_token");
    const isAuthenticated = token && token !== "";

    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState("");
    const [validationError, setValidationError] = useState("");
    const [apiError, setApiError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const isMountedRef = useRef(true);

    useEffect(() => {
        return () => {
            isMountedRef.current = false;
        };
    }, []);

    const handleFileChange = (e) => {
        const selected = e.target.files[0];
        setApiError("");
        setValidationError("");

        if (!selected) {
            setFile(null);
            setPreview("");
            return;
        }

        if (!selected.type.startsWith("image/")) {
            setFile(null);
            setPreview("");
            setValidationError("Можно загрузить только изображение (JPG или PNG)");
            return;
        }

        setFile(selected);

        const reader = new FileReader();
        reader.onload = () => {
            if (isMountedRef.current) {
                setPreview(reader.result);
            }
        };
        reader.readAsDataURL(selected);
    };

    const uploadBase64Image = (base64String) => {
        setSubmitting(true);
        UserService.setAvatar({ avatar: base64String })
            .then(() => {
                navigate("/profile/");
            })
            .catch((e) => {
                setApiError(e.toString());
            })
            .finally(() => {
                if (isMountedRef.current) setSubmitting(false);
            });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setApiError("");

        if (!file || !preview) {
            setValidationError("Выберите изображение для загрузки");
            return;
        }

        uploadBase64Image(preview);
    };

    if (!isAuthenticated) {
        return (
            <div className="avatar-page">
                <div className="avatar-page__container">
                    <Alert variant="warning" data-testid="avatar-unauthorized">
                        You are not logged in. Please{" "}
                        <Link to="/login/">login</Link>.
                    </Alert>
                </div>
            </div>
        );
    }

    return (
        <div className="avatar-page">
            <div className="avatar-page__container">
                <Card className="avatar-card" data-testid="avatar-card">
                    <div className="avatar-card__header">
                        <span className="avatar-card__icon">
                            <FaUserCircle />
                        </span>
                        <div>
                            <h1 className="avatar-card__title">Change avatar</h1>
                            <p className="avatar-card__subtitle">
                                Загрузите новое изображение профиля
                            </p>
                        </div>
                    </div>

                    {apiError && (
                        <Alert
                            variant="danger"
                            dismissible
                            onClose={() => setApiError("")}
                            className="avatar-card__api-error"
                            data-testid="avatar-api-error"
                        >
                            {apiError}
                        </Alert>
                    )}

                    <Card.Body className="avatar-card__body">
                        <form onSubmit={handleSubmit} className="avatar-form">
                            <label
                                htmlFor="avatar-file-input"
                                className={`avatar-upload ${
                                    validationError ? "avatar-upload--invalid" : ""
                                }`}
                            >
                                <input
                                    id="avatar-file-input"
                                    type="file"
                                    accept=".png, .jpg"
                                    onChange={handleFileChange}
                                    className="visually-hidden"
                                    data-testid="avatar-file-input"
                                />
                                {preview ? (
                                    <div className="avatar-preview">
                                        <img
                                            src={preview}
                                            alt="Предпросмотр аватара"
                                            data-testid="avatar-preview"
                                        />
                                    </div>
                                ) : (
                                    <span
                                        className="avatar-upload__icon"
                                        aria-hidden="true"
                                    >
                                        <FaCloudUploadAlt />
                                    </span>
                                )}
                                <span className="avatar-upload__text">
                                    Choose image
                                </span>
                                <span
                                    className="avatar-upload__hint"
                                    aria-hidden="true"
                                >
                                    JPG или PNG
                                </span>
                            </label>

                            {validationError && (
                                <div
                                    className="avatar-form__error"
                                    data-testid="avatar-validation-error"
                                >
                                    {validationError}
                                </div>
                            )}

                            <div className="avatar-form__actions">
                                <Button
                                    type="submit"
                                    disabled={submitting}
                                    className="avatar-form__submit"
                                    data-testid="avatar-submit-btn"
                                >
                                    Submit
                                </Button>
                            </div>
                        </form>
                    </Card.Body>
                </Card>
            </div>
        </div>
    );
};

export default Avatar;