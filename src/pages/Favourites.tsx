import {
  IonPage,
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonIcon,
  IonSegment,
  IonSegmentButton,
  IonLabel,
} from "@ionic/react";
import { heart } from "ionicons/icons";
import { useState } from "react";

const Favourites: React.FC = () => {
  const [segment, setSegment] = useState<"items" | "shops">("items");

  return (
    <IonPage>
      
      <IonHeader>
        <IonToolbar style={{ "--background": "#dc2626" }}>
          <IonTitle style={{ color: "#fff" }}>Favorites</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent style={{ "--background": "#f5f5f5" }}>
        
        <IonHeader collapse="condense">
          <IonToolbar style={{ "--background": "#dc2626" }}>
            <IonTitle size="large" style={{ color: "#fff" }}>
              Favorites
            </IonTitle>
          </IonToolbar>
        </IonHeader>

        <div style={{ background: "#fff", paddingTop: 8 }}>
          <IonSegment
            value={segment}
            onIonChange={(e) => setSegment(e.detail.value as any)}
          >
            <IonSegmentButton value="items">
              <IonLabel>Items</IonLabel>
            </IonSegmentButton>
            <IonSegmentButton value="shops">
              <IonLabel>Shops</IonLabel>
            </IonSegmentButton>
          </IonSegment>
        </div>

        <div style={{ padding: 16 }}>
          {segment === "items" && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: 16,
              }}
            >
              <FavouriteCard
                title="Kids classic pajamas"
                price="€204.68"
                rating="★★★★★"
                reviews="(1,722)"
                image="https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf"
                badge="Bestseller"
              />

              <FavouriteCard
                title="Yellow Spring Flower"
                price="€260.00"
                rating="★★★★★"
                reviews="(510)"
                image="https://images.unsplash.com/photo-1523413651479-597eb2da0ad6"
              />

              <FavouriteCard
                title="Musical toy cloud pillow"
                price="€2,416.96"
                rating="★★★★★"
                reviews="(400)"
                image="https://images.unsplash.com/photo-1519710164239-da123dc03ef4"
              />
            </div>
          )}

          {segment === "shops" && (
            <div style={{ textAlign: "center", color: "#666", marginTop: 40 }}>
              No favourite shops yet
            </div>
          )}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Favourites;

/* ---------- CARD ---------- */

const FavouriteCard = ({
  title,
  price,
  rating,
  reviews,
  image,
  badge,
}: any) => (
  <div
    style={{
      background: "#fff",
      borderRadius: 16,
      padding: 8,
      boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
      position: "relative",
    }}
  >
    {/* HEART */}
    <div
      style={{
        position: "absolute",
        top: 10,
        right: 10,
        width: 28,
        height: 28,
        borderRadius: "50%",
        background: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
      }}
    >
      <IonIcon icon={heart} style={{ color: "#dc2626" }} />
    </div>

    {/* IMAGE */}
    <img
      src={image}
      alt={title}
      style={{
        width: "100%",
        height: 140,
        objectFit: "cover",
        borderRadius: 12,
      }}
    />

    {/* INFO */}
    <div style={{ padding: "8px 4px" }}>
      <p style={{ fontSize: 13, fontWeight: 600 }}>{title}</p>

      <div style={{ fontSize: 12, color: "#444", margin: "4px 0" }}>
        {rating} <span style={{ color: "#777" }}>{reviews}</span>
      </div>

      {badge && (
        <span
          style={{
            fontSize: 11,
            background: "#fef3c7",
            padding: "2px 6px",
            borderRadius: 6,
            marginBottom: 4,
            display: "inline-block",
          }}
        >
          {badge}
        </span>
      )}

      <div style={{ fontWeight: 700, marginTop: 4 }}>{price}</div>
    </div>
  </div>
);
