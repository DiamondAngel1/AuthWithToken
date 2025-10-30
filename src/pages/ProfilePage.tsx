import { useGetProfileQuery } from "../services/apiAccount";
import "./ProfilePageStyles.css"; // Підключення стилів

export default function ProfilePage() {
    const { data: profile, isLoading, isError } = useGetProfileQuery();

    if (isLoading) return <p className="loading">Завантаження...</p>;
    if (isError) return <p className="error">Помилка при завантаженні профілю</p>;

    return (
        <div className="form-container">
            <p className="title">Профіль користувача</p>
            <div className="form">
                <div className="image-wrapper" style={{ marginBottom: "1rem" }}>
                    <img
                        src={`https://lohika.itstep.click/images/200_${profile?.photo}`}
                        alt="Фото користувача"
                    />
                </div>

                <div className="input-group">
                    <label>Email</label>
                    <p>{profile?.email}</p>
                </div>
                <div className="input-group">
                    <label>Ім’я</label>
                    <p>{profile?.firstName}</p>
                </div>
                <div className="input-group">
                    <label>Прізвище</label>
                    <p>{profile?.secondName}</p>
                </div>
                <div className="input-group">
                    <label>Телефон</label>
                    <p>{profile?.phone}</p>
                </div>
            </div>
        </div>
    );
}
