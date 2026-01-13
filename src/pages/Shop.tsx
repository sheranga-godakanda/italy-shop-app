import {
  IonPage,
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonIcon,
  IonSearchbar,
} from "@ionic/react";
import {
  locationOutline,
  storefrontOutline,
  heartOutline,
  swapVerticalOutline,
} from "ionicons/icons";

const Shop: React.FC = () => {
  return (
    <IonPage>
      {/* TOP HEADER (SAFE AREA) */}
      <IonHeader>
        <IonToolbar style={{ "--background": "#dc2626" }}>
          <IonTitle style={{ color: "#ffffff" }}>Discover</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent style={{ "--background": "#f5f5f5" }}>
        {/* LARGE TITLE */}
        <IonHeader collapse="condense">
          <IonToolbar style={{ "--background": "#dc2626" }}>
            <IonTitle size="large" style={{ color: "#ffffff" }}>
              Discover
            </IonTitle>
          </IonToolbar>
        </IonHeader>

        {/* RED HEADER BLOCK */}
        <div
          style={{
            backgroundColor: "#dc2626",
            padding: "12px 16px 24px",
            borderBottomLeftRadius: 24,
            borderBottomRightRadius: 24,
            color: "#ffffff",
          }}
        >
          <p style={{ fontSize: 14, opacity: 0.9, marginBottom: 12 }}>
            Everything we have to offer
          </p>

          <IonSearchbar
            placeholder="Find items or offers"
            style={{
              "--background": "#ffffff",
              "--color": "#000000",
              "--placeholder-color": "#666666",
              "--icon-color": "#666666",
            }}
          />
        </div>

        {/* CONTENT */}
        <div style={{ padding: 16, marginTop: 16 }}>
          {/* FILTER BAR */}
          <div
            style={{
              backgroundColor: "#ffffff",
              borderRadius: 999,
              padding: "12px 16px",
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 24,
              boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
            }}
          >
            <FilterItem icon={locationOutline} label="Location" />
            <FilterItem icon={storefrontOutline} label="Shops" />
            <FilterItem icon={heartOutline} label="Favourites" />
            <FilterItem icon={swapVerticalOutline} label="Sort" />
          </div>

          {/* TITLE */}
          <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16 }}>
            Recent Posts
          </h2>

          {/* POSTS */}
          <PostCard
            title="Ministry of Crab"
            description="Take two former cricket players and food enthusiasts, a skilled master-chef and some of the most delicious lagoon crabs..."
            image="https://images.unsplash.com/photo-1604908177522-4292a1c5b3c1"
          />

          <PostCard
            title="Nuga Gama"
            description="Nuga Gama offers outstanding Sri Lankan cuisine in an authentic atmosphere."
            image="https://images.unsplash.com/photo-1542528180-1c2803fa048f"
          />
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Shop;

/* ---------- FILTER ITEM ---------- */

const FilterItem = ({ icon, label }: any) => (
  <div style={{ textAlign: "center", fontSize: 12, color: "#444" }}>
    <div
      style={{
        width: 36,
        height: 36,
        backgroundColor: "#fee2e2",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 4,
      }}
    >
      <IonIcon icon={icon} style={{ color: "#dc2626", fontSize: 18 }} />
    </div>
    {label}
  </div>
);

/* ---------- POST CARD ---------- */

const PostCard = ({ title, description, image }: any) => (
  <div
    style={{
      backgroundColor: "#ffffff",
      borderRadius: 16,
      padding: 16,
      marginBottom: 24,
      boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
    }}
  >
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: "50%",
          backgroundColor: "#9ca3af",
        }}
      />
      <h3 style={{ fontWeight: 600 }}>{title}</h3>
    </div>

    <p style={{ fontSize: 14, color: "#555", margin: "12px 0" }}>
      {description}
    </p>

    <img
      src={image}
      alt={title}
      style={{
        width: "100%",
        height: 180,
        objectFit: "cover",
        borderRadius: 12,
      }}
    />
  </div>
);
