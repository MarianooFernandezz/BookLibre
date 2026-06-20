import { useState } from "react";
import { type User, type UserUpdateDTO } from "@Domain/User";
import "./Profile.css";
import { UserDataSidebar } from "@Components/Cards/UserDataSidebar/UserDataSidebar";
import { ProfileHeader } from "@Components/Cards/ProfileHeader/ProfileHeader";
import { type Book } from "@Domain/Book";
import { BookManagementTable } from "@Components/Tables/BookManagement/BookManagement";
import { showError } from "@Utils/Error";
import { bookService } from "@Service/Book.service";
import { useNavigate } from "react-router-dom";
import { userService } from "@Service/User.service";
import { useOnInit } from "@Hooks/Hooks";
import { AuthContext } from "@Context/AuthContext";
import { useContext } from "react";
import { AddBookModal } from "@Components/Modals/CreateBook/CreateBook";
import { Role } from "@Domain/User";

export type FilterTab = "todos" | "disponibles" | "prestados";

export const useAuth = () => useContext(AuthContext);

export const Profile = () => {
  const { userId, setAuthData } = useAuth();
  const [profile, setProfile] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState<UserUpdateDTO>({} as UserUpdateDTO);
  const [books, setBooks] = useState<Book[]>([]);
  const [isAddBookModalOpen, setIsAddBookModalOpen] = useState(false);
  const isPublisher = profile?.roles?.includes(Role.PUBLISHER) ?? false;
  const [clicks, setClicks] = useState<Map<string, number>>(new Map());

  const fetchUser = async () => {
    if (!userId) {
      showError("User ID not found");
      return;
    }
    try {
      const profileData = await userService.getProfile(Number(userId));

      setProfile(profileData.user);
      setBooks(profileData.user.ownedBooks);
      setClicks(profileData.clicks);

      setEditData({
        fullName: profileData.user.fullName,
        description: profileData.user.description,
        email: profileData.user.email,
        phone: profileData.user.phone,
        city: profileData.user.city,
        roles: profileData.user.roles,
        imgUrl: profileData.user.imgUrl,
      });
    } catch (e) {
      showError(e as Error);
      setError((e instanceof Error ? e.message : null) || "Error desconocido");
    } finally {
      setLoading(false);
    }
  };

  useOnInit(() => {
    fetchUser();
  });

  const handleToggleEdit = () => {
    setIsEditing((prev) => !prev);
  };

  const validateUserUpdate = (data: UserUpdateDTO): string | null => {
    if (!data.fullName.trim()) {
      return "El nombre es obligatorio";
    }

    if (!data.email.trim()) {
      return "El email es obligatorio";
    }

    if (!/\S+@\S+\.\S+/.test(data.email)) {
      return "El email no es válido";
    }

    if (!data.phone.trim()) {
      return "El teléfono es obligatorio";
    }

    if (!data.city.trim()) {
      return "La ciudad es obligatoria";
    }

    if (!data.roles || data.roles.length === 0) {
      return "Tenés que seleccionar al menos un tipo de usuario";
    }

    return null;
  };
  const handleSaveProfile = async () => {
    if (!editData || !profile) return;

    const errorMsg = validateUserUpdate(editData);
    if (errorMsg) {
      showError(errorMsg);
      return;
    }

    try {
      const { user, token } = await userService.update(profile.id, editData);
      setProfile(user);
      setAuthData(String(user.id), token);
      setIsEditing(false);
    } catch (e) {
      showError(e);
    }
  };

  const handleAddBook = () => {
    setIsAddBookModalOpen(true);
  };

  const handleBookAdded = async () => {
    await fetchUser();
  };

  const handleEditBook = (book: Book) => {
    navigate(`/Edicion_libro/${book.id}`);
  };

  const handleDeleteBook = async (book: Book) => {
    try {
      await bookService.delete(book);
      setBooks((prevBooks) => prevBooks.filter((b) => b.id !== book.id));
    } catch (e) {
      showError(e);
    }
  };

  if (loading) {
    return (
      <div className="page page--centered">
        <div className="spinner" />
        <p className="loading-text">Cargando perfil…</p>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="page page--centered">
        <p className="error-text">No se pudo cargar el perfil: {error}</p>
        <button className="btn-add" onClick={() => window.location.reload()}>
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <div className="page">
      <ProfileHeader
        profile={profile}
        isEditing={isEditing}
        editData={editData}
        setEditData={setEditData}
        onToggleEdit={handleToggleEdit}
        onSave={handleSaveProfile}
      />

      <div className="body-grid">
        <UserDataSidebar
          profile={profile}
          isEditing={isEditing}
          editData={editData}
          setEditData={setEditData}
        />
        <BookManagementTable
          books={books}
          clicks={clicks}
          onAddBook={handleAddBook}
          onEditBook={handleEditBook}
          onDeleteBook={handleDeleteBook}
          canManage={isPublisher}
        />
      </div>
      <AddBookModal
        isOpen={isAddBookModalOpen}
        onClose={() => setIsAddBookModalOpen(false)}
        onBookAdded={handleBookAdded}
        userId={Number(userId)}
      />
    </div>
  );
};
