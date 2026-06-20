import { type User, type UserUpdateDTO } from "@Domain/User";
import { TextField } from "@mui/material";
import { MapPinIcon } from "@phosphor-icons/react";

const registerYear = (dateStr: string) => {
  try {
    return new Date(dateStr).getFullYear();
  } catch {
    return "—";
  }
};

function Avatar({ imgUrl, name }: { imgUrl?: string; name: string }) {
  return (
    <div className="avatar">
      {imgUrl ?
        <img src={imgUrl} alt={name} />
      : <svg viewBox="0 0 40 40" fill="none">
          <circle cx="20" cy="15" r="8" fill="var(--color-button-blue)" />
          <path
            d="M4 40c0-8.837 7.163-16 16-16s16 7.163 16 16"
            fill="var(--color-button-blue)"
          />
        </svg>
      }
    </div>
  );
}

export const ProfileHeader = ({
  profile,
  isEditing,
  editData,
  setEditData,
  onToggleEdit,
  onSave,
}: {
  profile: User;
  isEditing: boolean;
  editData: UserUpdateDTO;
  setEditData: (data: UserUpdateDTO) => void;
  onToggleEdit: () => void;
  onSave: () => void;
}) => {
  return (
    <div className="header-card card">
      <div className="header-left">
        <Avatar imgUrl={profile.imgUrl} name={profile.fullName} />
        <div className="flex flex-col gap-2">
          {isEditing ?
            <TextField
              id="standard-basic"
              label="Nombre"
              variant="standard"
              value={editData.fullName}
              onChange={(e) =>
                setEditData({ ...editData, fullName: e.target.value })
              }
              sx={{
                "& .MuiInputBase-input": {
                  paddingLeft: "4px",
                },
                "& .MuiInputBase-root": {
                  fontFamily: "DM Sans, sans-serif",
                  height: "1.5rem",
                },
                "& .MuiInputLabel-root": {
                  fontFamily: "DM Sans, sans-serif",
                  transform: "translate(0px, 15px) ",
                },
                "& .MuiInputLabel-root.Mui-focused": {
                  transform: "translate(2px, -2px) scale(0.75)",
                  backgroundColor: "var(--color-background-card)",
                },
                "& .MuiInputLabel-shrink": {
                  transform: "translate(2px, -2px) scale(0.75)",
                },
              }}
            />
          : <h1 className="header-name">{profile.fullName}</h1>}

          {isEditing ?
            <TextField
              id="standard-basic"
              label="Descripcion"
              variant="standard"
              value={editData.description}
              onChange={(e) =>
                setEditData({ ...editData, description: e.target.value })
              }
              sx={{
                "& .MuiInputBase-input": {
                  paddingLeft: "4px",
                },
                "& .MuiInputBase-root": {
                  fontFamily: "DM Sans, sans-serif",
                  height: "1.5rem",
                },
                "& .MuiInputLabel-root": {
                  fontFamily: "DM Sans, sans-serif",
                  transform: "translate(0px, 15px) ",
                },
                "& .MuiInputLabel-root.Mui-focused": {
                  transform: "translate(2px, -2px) scale(0.75)",
                  backgroundColor: "var(--color-background-card)",
                },
                "& .MuiInputLabel-shrink": {
                  transform: "translate(2px, -2px) scale(0.75)",
                },
              }}
            />
          : <p className="header-subtitle">{profile.description}</p>}

          <div className="header-meta">
            <span className="meta-chip">
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              Se unió en {registerYear(profile.registerDate)}
            </span>
            {isEditing ?
              <TextField
                id="standard-basic"
                label="Ciudad"
                variant="standard"
                value={editData.city}
                onChange={(e) =>
                  setEditData({ ...editData, city: e.target.value })
                }
                sx={{
                  transform: "translate(2px, -10px) scale(0.9)",

                  "& .MuiInputBase-input": {
                    paddingLeft: "4px",
                  },
                  "& .MuiInputBase-root": {
                    fontFamily: "DM Sans, sans-serif",
                    height: "1.5rem",
                  },
                  "& .MuiInputLabel-root": {
                    fontFamily: "DM Sans, sans-serif",
                    transform: "translate(0px, 15px) ",
                  },
                  "& .MuiInputLabel-root.Mui-focused": {
                    transform: "translate(2px, -2px) scale(0.75)",
                    backgroundColor: "var(--color-background-card)",
                  },
                  "& .MuiInputLabel-shrink": {
                    transform: "translate(2px, -2px) scale(0.75)",
                  },
                }}
              />
            : <span className="meta-chip">
                <MapPinIcon size={14} />
                {profile.city}
              </span>
            }

            <span className="meta-chip">
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                <polyline points="16 7 22 7 22 13" />
              </svg>
              Bibliokarma {profile.biblioKarmas.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
      <button className="btn-edit" onClick={isEditing ? onSave : onToggleEdit}>
        <svg
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
        {isEditing ? "Guardar" : "Editar Perfil"}
      </button>
    </div>
  );
};
