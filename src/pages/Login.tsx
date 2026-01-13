import {
    IonPage,
    IonContent,
    IonInput,
    IonItem,
    IonLabel,
    IonButton,
    IonToast,
  } from "@ionic/react";
  import { useState } from "react";
  import { useHistory } from "react-router-dom";
  import axios from "axios";
  import { api } from "../config";
  

  
  const Login: React.FC = () => {
    const history = useHistory();
  
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
  
    const submit = async () => {
      if (!email || !password) {
        setError("Email and password are required");
        return;
      }
  
      setLoading(true);
      try {
        const res = await axios.post(`${api}/auth/local`, {
          identifier: email.trim(),   
          password: password,
        });
  
        localStorage.setItem("jwt", res.data.jwt);
        localStorage.setItem("user", JSON.stringify(res.data.user));
  
        history.replace("/tabs/Shop");

      } catch (err: any) {
        console.error("LOGIN ERROR:", err.response?.data);
  
        setError(
          err.response?.data?.error?.message ||
          "Invalid email or password"
        );
      } finally {
        setLoading(false);
      }
    };
  
    return (
      <IonPage>
        <IonContent fullscreen>
          <div className="h-full flex items-center justify-center px-4">
            <div className="w-full max-w-sm bg-white rounded-2xl p-6 shadow-xl">
              <h1 className="text-2xl font-bold text-center mb-6">Login</h1>
  
              <IonItem>
                <IonLabel position="stacked">Email</IonLabel>
                <IonInput
                  type="email"
                  value={email}
                  onIonChange={(e) => setEmail(e.detail.value || "")}
                  disabled={loading}
                />
              </IonItem>
  
              <IonItem className="mt-3">
                <IonLabel position="stacked">Password</IonLabel>
                <IonInput
                  type="password"
                  value={password}
                  onIonChange={(e) => setPassword(e.detail.value || "")}
                  disabled={loading}
                />
              </IonItem>
  
              <IonButton
                expand="block"
                className="mt-6"
                onClick={submit}
                disabled={loading}
              >
                {loading ? "Logging in..." : "Login"}
              </IonButton>
  
              <p
                className="text-center text-sm mt-4 text-gray-600"
                onClick={() => history.push("/signup")}
              >
                Don’t have an account?{" "}
                <span className="text-orange-500 font-semibold">Sign up</span>
              </p>
            </div>
  
            <IonToast
              isOpen={!!error}
              message={error}
              duration={3000}
              color="danger"
              onDidDismiss={() => setError("")}
            />
          </div>
        </IonContent>
      </IonPage>
    );
  };
  
  export default Login;
  