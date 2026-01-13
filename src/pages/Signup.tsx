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
  
  const Signup: React.FC = () => {
    const history = useHistory();
  
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
  
    const submit = async () => {
      if (!username || !email || !password) {
        setError("All fields are required");
        return;
      }
  
      setLoading(true);
      try {
        await axios.post(`${api}/auth/local/register`, {
            username,
            email,
            password,
          });
          
          
  
        history.replace("/login");
      } catch (err: any) {
        console.error("SIGNUP ERROR:", err.response?.data);
        setError(err.response?.data?.error?.message || "Signup failed");
      } finally {
        setLoading(false);
      }
    };
  
    return (
      <IonPage>
        <IonContent fullscreen>
          <div className="h-full flex items-center justify-center px-4">
            <div className="w-full max-w-sm bg-white rounded-2xl p-6 shadow-xl">
              <h1 className="text-2xl font-bold text-center mb-6">
                Create Account
              </h1>
  
              <IonItem>
                <IonLabel position="stacked">Username</IonLabel>
                <IonInput
                  value={username}
                  onIonChange={(e) => setUsername(e.detail.value || "")}
                  disabled={loading}
                />
              </IonItem>
  
              <IonItem className="mt-3">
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
                {loading ? "Creating..." : "Sign Up"}
              </IonButton>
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
  
  export default Signup;
  