import {
  IonPage,
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonInput,
  IonItem,
  IonLabel,
  IonButton,
  IonIcon,
} from "@ionic/react";
import { personCircleOutline } from "ionicons/icons";
import { useState } from "react";

const Profile: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  return (
    <IonPage>
     
      <IonHeader>
        <IonToolbar style={{ "--background": "#dc2626" }}>
          <IonTitle style={{ color: "#ffffff" }}>Profile</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent style={{ "--background": "#f5f5f5" }}>
       
        <IonHeader collapse="condense" className="profile-condensed-header">
          <IonToolbar style={{ "--background": "#dc2626" }}>
            <IonTitle size="large" style={{ color: "#ffffff" }}>
              Profile
            </IonTitle>
          </IonToolbar>
        </IonHeader>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            margin: "32px 0",
          }}
        >
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: "50%",
              backgroundColor: "#fee2e2",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <IonIcon
              icon={personCircleOutline}
              style={{ fontSize: 64, color: "#dc2626" }}
            />
          </div>
        </div>

        {/* FORM */}
        <div style={{ padding: "0 16px" }}>
          <IonItem
            style={{
              "--background": "#ffffff",
              borderRadius: 999,
              marginBottom: 16,
            }}
          >
            <IonLabel position="stacked">Change Name</IonLabel>
            <IonInput
              value={name}
              onIonChange={(e) => setName(e.detail.value || "")}
            />
          </IonItem>

          <IonItem
            style={{
              "--background": "#ffffff",
              borderRadius: 999,
              marginBottom: 24,
            }}
          >
            <IonLabel position="stacked">Email</IonLabel>
            <IonInput
              type="email"
              value={email}
              onIonChange={(e) => setEmail(e.detail.value || "")}
            />
          </IonItem>

          <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16 }}>
            Change Password
          </h2>

          <IonItem
            style={{
              "--background": "#ffffff",
              borderRadius: 999,
              marginBottom: 16,
            }}
          >
            <IonLabel position="stacked">Current Password</IonLabel>
            <IonInput
              type="password"
              value={currentPassword}
              onIonChange={(e) =>
                setCurrentPassword(e.detail.value || "")
              }
            />
          </IonItem>

          <IonItem
            style={{
              "--background": "#ffffff",
              borderRadius: 999,
              marginBottom: 16,
            }}
          >
            <IonLabel position="stacked">New Password</IonLabel>
            <IonInput
              type="password"
              value={newPassword}
              onIonChange={(e) => setNewPassword(e.detail.value || "")}
            />
          </IonItem>

          <IonItem
            style={{
              "--background": "#ffffff",
              borderRadius: 999,
              marginBottom: 32,
            }}
          >
            <IonLabel position="stacked">Confirm Password</IonLabel>
            <IonInput
              type="password"
              value={confirmPassword}
              onIonChange={(e) =>
                setConfirmPassword(e.detail.value || "")
              }
            />
          </IonItem>

          <IonButton
            expand="block"
            style={{
              "--background": "#dc2626",
              "--color": "#ffffff",
              height: 48,
              borderRadius: 999,
              fontWeight: 600,
            }}
          >
            Save Changes
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Profile;
