import {useState} from "react";
import {useRegisterMutation} from "../services/apiAccount";
import {useNavigate} from "react-router-dom";
import "./RegisterPageStyles.css"; // Підключення стилів

export default function RegisterPage() {
    const [form, setForm] = useState({
        email: "",
        firstName: "",
        secondName: "",
        photo: "",
        phone: "",
        password: "",
        confirmPassword: "",
    });

    const [preview, setPreview] = useState<string | null>(null);
    const [register, {isLoading, isError}] = useRegisterMutation();
    const navigate = useNavigate();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const {name, value} = e.target;
        setForm((prev) => ({...prev, [name]: value}));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onloadend = () => {
            const base64 = reader.result as string;
            setForm((prev) => ({...prev, photo: base64}));
            setPreview(base64);
        };
        reader.readAsDataURL(file);
    };

    const removeImage = () => {
        setForm((prev) => ({...prev, photo: ""}));
        setPreview(null);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await register(form).unwrap();
            localStorage.setItem("token", response.token);
            navigate("/profile");
        } catch (err) {
            console.error("Registration failed", err);
        }
    };

    return (
        <div className="form-container">
            <p className="title">Реєстрація</p>
            <form onSubmit={handleSubmit} className="form">
                <div className="input-group">
                    <label>Email</label>
                    <input name="email" value={form.email} onChange={handleChange} required/>
                </div>
                <div className="input-group">
                    <label>Ім’я</label>
                    <input name="firstName" value={form.firstName} onChange={handleChange} required/>
                </div>
                <div className="input-group">
                    <label>Прізвище</label>
                    <input name="secondName" value={form.secondName} onChange={handleChange} required/>
                </div>
                <div className="input-group">
                    <label>Телефон</label>
                    <input name="phone" value={form.phone} onChange={handleChange} required/>
                </div>
                <div className="input-group">
                    <label>Пароль</label>
                    <input name="password" type="password" value={form.password} onChange={handleChange} required/>
                </div>
                <div className="input-group">
                    <label>Підтвердження пароля</label>
                    <input name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange}
                           required/>
                </div>

                <div className="input-group" style={{justifyContent: "center"}}>
                    <label htmlFor="file" style={{width: "100%"}}>Фото профілю</label>

                    {preview && (
                        <div className="image-wrapper" onClick={removeImage}>
                            <img src={preview} alt="Preview"/>
                            <div className="overlay">
                                <svg className="trash-icon" viewBox="0 0 24 24" fill="none" stroke="white"
                                     strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="3 6 5 6 21 6"></polyline>
                                    <path d="M19 6l-2 14H7L5 6"></path>
                                    <path d="M10 11v6"></path>
                                    <path d="M14 11v6"></path>
                                </svg>
                            </div>
                        </div>
                    )}
                </div>

                <label htmlFor="file" className="footer">
                    <p>Завантажити фото</p>
                </label>
                <input id="file" type="file" accept="image/*" onChange={handleFileChange}/>

                <div className="input-group">
                    <button type="submit" className="sign" disabled={isLoading}>Створити</button>
                </div>
                {isError && <p className="text-danger" style={{marginTop: "8px"}}>Помилка реєстрації</p>}
            </form>
        </div>
    );
}
