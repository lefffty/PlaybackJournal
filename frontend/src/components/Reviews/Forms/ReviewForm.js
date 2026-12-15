import { useState } from "react";
import { Alert, Button, Card, Form } from "react-bootstrap";
import { FaPen, FaTag, FaAlignLeft } from "react-icons/fa";

import ReviewService from "../../../services/ReviewService";
import "./ReviewForm.css";

const REVIEW_TYPES = [
    { value: "positive", label: "Положительная" },
    { value: "negative", label: "Отрицательная" },
    { value: "neutral", label: "Нейтральная" },
];

const TITLE_MAX = 200;
const TEXT_MAX = 5000;

const ReviewForm = ({ albumId, onReviewAdded }) => {
    const [errors, setErrors] = useState({
        title: false,
        text: false,
        type: false,
    });
    const [apiError, setApiError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [reviewFormData, setReviewFormData] = useState({
        title: "",
        text: "",
        type: "",
        album: albumId,
    });

    const clearError = (field) => {
        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: false }));
        }
    };

    const onSubmitClick = (e) => {
        e.preventDefault();
        setApiError("");

        if (!reviewFormData.title.trim()) {
            setErrors((prev) => ({ ...prev, title: true }));
            return;
        }
        if (!reviewFormData.type) {
            setErrors((prev) => ({ ...prev, type: true }));
            return;
        }
        if (!reviewFormData.text.trim()) {
            setErrors((prev) => ({ ...prev, text: true }));
            return;
        }

        setSubmitting(true);
        ReviewService.createReview(reviewFormData)
            .then(() => {
                setReviewFormData({
                    title: "",
                    text: "",
                    type: "",
                    album: albumId,
                });
                setErrors({ title: false, text: false, type: false });
                if (onReviewAdded) onReviewAdded();
            })
            .catch((err) => {
                setApiError(err.toString());
            })
            .finally(() => {
                setSubmitting(false);
            });
    };

    return (
        <div className="review-form" data-testid="review-form">
            <Card className="review-form__card" data-testid="review-form-card">
                <div className="review-form__header">
                    <h2
                        className="review-form__title"
                        data-testid="review-form-title"
                    >
                        Написать рецензию
                    </h2>
                    <p className="review-form__subtitle">
                        Поделитесь впечатлениями об альбоме
                    </p>
                </div>

                {apiError && (
                    <Alert
                        variant="danger"
                        className="review-form__api-error"
                        data-testid="review-form-api-error"
                        dismissible
                        onClose={() => setApiError("")}
                    >
                        {apiError}
                    </Alert>
                )}

                <Form onSubmit={onSubmitClick} className="review-form__form">
                    <Form.Group className="review-form__group">
                        <div className="review-form__field-header">
                            <Form.Label
                                data-testid="review-title"
                                className="review-form__label"
                            >
                                <FaPen className="review-form__label-icon" />
                                Заголовок рецензии
                            </Form.Label>
                            <span className="review-form__counter">
                                {reviewFormData.title.length} / {TITLE_MAX}
                            </span>
                        </div>
                        <Form.Control
                            data-testid="review-title-control"
                            type="text"
                            value={reviewFormData.title}
                            onChange={(e) => {
                                setReviewFormData({
                                    ...reviewFormData,
                                    title: e.target.value,
                                });
                                clearError("title");
                            }}
                            isInvalid={errors.title}
                            maxLength={TITLE_MAX}
                            placeholder="Например: «Классика, проверенная временем»"
                        />
                        <Form.Control.Feedback type="invalid">
                            Поле не может быть пустым
                        </Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group className="review-form__group">
                        <div className="review-form__field-header">
                            <Form.Label
                                data-testid="review-type"
                                className="review-form__label"
                            >
                                <FaTag className="review-form__label-icon" />
                                Тип рецензии
                            </Form.Label>
                        </div>
                        <Form.Select
                            data-testid="review-type-control"
                            className={`review-form__select ${
                                reviewFormData.type
                                    ? `review-form__select--${reviewFormData.type}`
                                    : ""
                            }`}
                            value={reviewFormData.type}
                            onChange={(e) => {
                                setReviewFormData({
                                    ...reviewFormData,
                                    type: e.target.value,
                                });
                                clearError("type");
                            }}
                            isInvalid={errors.type}
                        >
                            <option value="">Выберите тип</option>
                            {REVIEW_TYPES.map(({ value, label }) => (
                                <option key={value} value={value}>
                                    {label}
                                </option>
                            ))}
                        </Form.Select>
                        <Form.Control.Feedback type="invalid">
                            Поле не может быть пустым
                        </Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group className="review-form__group">
                        <div className="review-form__field-header">
                            <Form.Label
                                data-testid="review-text"
                                className="review-form__label"
                            >
                                <FaAlignLeft className="review-form__label-icon" />
                                Текст рецензии
                            </Form.Label>
                            <span className="review-form__counter">
                                {reviewFormData.text.length} / {TEXT_MAX}
                            </span>
                        </div>
                        <Form.Control
                            data-testid="review-text-control"
                            as="textarea"
                            rows={6}
                            value={reviewFormData.text}
                            onChange={(e) => {
                                setReviewFormData({
                                    ...reviewFormData,
                                    text: e.target.value,
                                });
                                clearError("text");
                            }}
                            isInvalid={errors.text}
                            maxLength={TEXT_MAX}
                            placeholder="Расскажите, чем альбом зацепил именно вас..."
                        />
                        <Form.Control.Feedback type="invalid">
                            Поле не может быть пустым
                        </Form.Control.Feedback>
                    </Form.Group>

                    <div className="review-form__footer">
                        <Button
                            type="submit"
                            data-testid="review-submit-btn"
                            className="review-form__submit"
                            disabled={submitting}
                        >
                            Опубликовать рецензию
                        </Button>
                    </div>
                </Form>
            </Card>
        </div>
    );
};

export default ReviewForm;