import { useState, useEffect } from "react";
import { Eye, EyeOff } from "lucide-react";

interface User {
  username: string;
  role: string;
}

interface AuthProps {
  token: string | null;
  setToken: (token: string | null) => void;
}

export default function Auth({ token, setToken }: AuthProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [message, setMessage] = useState<{
    text: string;
    isError: boolean;
  } | null>(null);

  useEffect(() => {
    if (!token) {
      setCurrentUser(null);
      return;
    }

    fetch("/api/auth/me", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Invalid token");
        return res.json();
      })
      .then((data: User) => setCurrentUser(data))
      .catch(() => {
        localStorage.removeItem("token");
        setToken(null);
      });
  }, [token, setToken]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setMessage(null);

    if (isLogin) {
      // OAuth2PasswordRequestForm x-www-form-urlencoded formátumot vár
      const body = new URLSearchParams();
      body.append("username", username);
      body.append("password", password);

      try {
        const res = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: body.toString(),
        });
        const data = await res.json();
        if (!res.ok)
          throw new Error(data.detail || "Incorrect username or password");

        localStorage.setItem("token", data.access_token);
        setToken(data.access_token);
        setUsername("");
        setPassword("");
      } catch (err: unknown) {
        setMessage({
          text: err instanceof Error ? err.message : "Error",
          isError: true,
        });
      }
      setBusy(false);
    } else {
      try {
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, password, role: "engineer" }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.detail || "Failed Registration");

        setIsLogin(true);
        setMessage({
          text: "Registration Successful. Please log in.",
          isError: false,
        });
        setPassword("");
      } catch (err: unknown) {
        setMessage({
          text: err instanceof Error ? err.message : "Error",
          isError: true,
        });
      }
      setBusy(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  if (currentUser) {
    return (
      <div>
        <span>
          Logged in: <strong>{currentUser.username}</strong> ({currentUser.role}
          )
        </span>
        <button type="button" onClick={handleLogout}>
          Logout
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "420px",
        margin: "2rem auto",
        textAlign: "left",
        flexDirection: "column",
        alignItems: "center",
        gap: "0.5rem",
        marginTop: "1rem",
      }}
    >
      <h4 style={{ margin: 0 }}>{isLogin ? "Login" : "Registration"}</h4>
      {message && (
        <p
          style={{
            color: message.isError ? "var(--pico-color-red-500)" : "inherit",
          }}
        >
          {message.text}
        </p>
      )}
      <article>
        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <div
            style={{
              position: "relative",
              width: "100%",
              marginBottom: "1rem",
            }}
          >
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ paddingRight: "2.75rem", marginBottom: 0 }}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              style={{
                position: "absolute",
                right: "0.75rem",
                top: "50%",
                transform: "translateY(-50%)",
                background: "none",
                border: "none",
                padding: 0,
                margin: 0,
                width: "auto",
                color: "var(--pico-muted-color)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
              }}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          <button
            type="submit"
            aria-busy={busy}
            disabled={busy}
            style={{ width: "240px", marginBottom: "0.5rem" }}
          >
            {isLogin ? "Login" : "Register"}
          </button>
          <button
            type="button"
            disabled={busy}
            style={{ width: "240px", marginBottom: 0 }}
            onClick={() => {
              setIsLogin(!isLogin);
              setMessage(null);
            }}
          >
            {isLogin ? "Register" : "Back"}
          </button>
        </form>
      </article>
    </div>
  );
}
