import { type User } from "@Domain/User";
import { roleLabel } from "@Pages/Profile/Utils";
import { TextField } from "@mui/material";
import MenuItem from "@mui/material/MenuItem";
import { Select } from "@mui/material";
import { type UserUpdateDTO } from "@Domain/User";
import { Role } from "@Domain/User";

export const UserDataSidebar = ({
  profile,
  isEditing,
  editData,
  setEditData,
}: {
  profile: User;
  isEditing: boolean;
  editData: UserUpdateDTO;
  setEditData: (data: UserUpdateDTO) => void;
}) => {
  return (
    <aside className="sidebar">
      <div className="sidebar-card">
        <h3 className="sidebar-title">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
          Mis Datos
        </h3>
        <div className="field-list">
          <div>
            {isEditing ?
              <TextField
                id="standard-basic"
                label="Email"
                variant="standard"
                value={editData.email}
                onChange={(e) =>
                  setEditData({ ...editData, email: e.target.value })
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
            : <>
                <div className="field-label">Email</div>{" "}
                <div className="field-value">{profile.email}</div>
              </>
            }
          </div>
          <div>
            {isEditing ?
              <TextField
                id="standard-basic"
                label="Teléfono"
                variant="standard"
                type="number"
                value={editData.phone}
                onChange={(e) =>
                  setEditData({ ...editData, phone: e.target.value })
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
            : <>
                <div className="field-label">Teléfono</div>
                <div className="field-value">{profile.phone}</div>
              </>
            }
          </div>
          <div>
            {isEditing ?
              <Select
                multiple
                displayEmpty
                value={editData.roles}
                variant="standard"
                onChange={(e) =>
                  setEditData({
                    ...editData,
                    roles: e.target.value as Role[],
                  })
                }
                renderValue={(selected) => {
                  const values = selected as Role[];

                  if (values.length === 0) {
                    return (
                      <span style={{ color: "#0009" }}>Seleccionar tipo</span>
                    );
                  }

                  return roleLabel(values);
                }}
                sx={{
                  fontFamily: "DM Sans, sans-serif",
                  width: "168px",
                  height: "1.5rem",
                  marginTop: "12px",
                }}
              >
                {Object.values(Role).map((type) => (
                  <MenuItem
                    key={type}
                    value={type}
                    sx={{
                      fontFamily: "DM Sans, sans-serif",
                    }}
                  >
                    {roleLabel([type])}
                  </MenuItem>
                ))}
              </Select>
            : <>
                <div className="field-label">Tipo de Perfil</div>
                <div className="field-value">{roleLabel(profile.roles)}</div>
              </>
            }
          </div>
        </div>
      </div>

      <div className="stats-row">
        <div className="stat-card">
          <span className="stat-number">{profile.lentBooks}</span>
          <span className="stat-label">Libros Prestados</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">{profile.readedBooks}</span>
          <span className="stat-label">Libros Leídos</span>
        </div>
      </div>
    </aside>
  );
};
