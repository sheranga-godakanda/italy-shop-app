import {
  IonPage,
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonIcon,
} from "@ionic/react";
import {
  fastFoodOutline,
  sparklesOutline,
  shirtOutline,
  cartOutline,
  bedOutline,
  businessOutline,
} from "ionicons/icons";

const Categories: React.FC = () => {
  return (
    <IonPage>
    
      <IonHeader>
        <IonToolbar style={{ "--background": "#dc2626" }}>
          <IonTitle style={{ color: "#ffffff" }}>Categories</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent style={{ "--background": "#f5f5f5" }}>
      
        <IonHeader collapse="condense">
          <IonToolbar style={{ "--background": "#dc2626" }}>
            <IonTitle size="large" style={{ color: "#ffffff" }}>
              Categories
            </IonTitle>
          </IonToolbar>
        </IonHeader>
        
        <div style={{ padding: 16 }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: 16,
            }}
          >
            <CategoryCard
              icon={fastFoodOutline}
              title="Food"
              color="#fee2e2"
            />
            <CategoryCard
              icon={sparklesOutline}
              title="Cosmetics"
              color="#e0f2fe"
            />
            <CategoryCard
              icon={shirtOutline}
              title="Clothing"
              color="#ede9fe"
            />
            <CategoryCard
              icon={cartOutline}
              title="Groceries"
              color="#dcfce7"
            />
            <CategoryCard
              icon={bedOutline}
              title="Furniture"
              color="#fef3c7"
            />
            <CategoryCard
              icon={businessOutline}
              title="Hotels"
              color="#ffe4e6"
            />
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Categories;

/* ---------- CATEGORY CARD ---------- */

const CategoryCard = ({ icon, title, color }: any) => (
  <div
    style={{
      background: "#ffffff",
      borderRadius: 20,
      padding: 20,
      textAlign: "center",
      boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
    }}
  >
    <div
      style={{
        width: 56,
        height: 56,
        borderRadius: "50%",
        background: color,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        margin: "0 auto 12px",
      }}
    >
      <IonIcon icon={icon} style={{ fontSize: 26, color: "#dc2626" }} />
    </div>

    <h3 style={{ fontSize: 16, fontWeight: 600 }}>{title}</h3>
  </div>
);
