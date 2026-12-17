import { format, isValid } from "date-fns";

const toDate = (value) => {
    if (!value) return null;
    const date = value instanceof Date ? value : new Date(value);
    return isValid(date) ? date : null;
};

export const formatDateTime = (value) =>
    toDate(value) ? format(toDate(value), "d MMMM yyyy 'г.' HH:mm") : "";

export const formatDate = (value) =>
    toDate(value) ? format(toDate(value), "d MMMM yyyy") : "";

export const formatDateOrdinal = (value) =>
    toDate(value) ? format(toDate(value), "do MMMM yyyy") : "";

export const formatYear = (value) =>
    toDate(value) ? format(toDate(value), "yyyy") : "";
