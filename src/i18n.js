import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import enJSON from "../locale/en.json";
import arJSON from "../locale/ar.json";
import esJSON from "../locale/es.json";
import frJSON from "../locale/fr.json";
import geJSON from "../locale/ge.json";
import chJSON from "../locale/ch.json";
import ruJSON from "../locale/ru.json";
const resources = {
    en: {
        translation: enJSON,
    },
    ar: {
        translation: arJSON,
    },
    es: {
        translation: esJSON, // Add Spanish translations
    },
    fr: {
        translation: frJSON,
    },
    ger: {
        translation: geJSON
    },
    zh: {
        translation: chJSON

    },
    ru: {
        translation: ruJSON
    }
};

const language = localStorage.getItem("language") || "en";

i18n.use(initReactI18next).init({
    fallbackLng: "en",
    debug: true,
    resources: {...resources },
    interpolation: {
        escapeValue: false,
    },
    lng: language,
}, (err) => {
    if (err) return console.log('i18next init error:', err);
    i18n.changeLanguage(language);
});

export default i18n;