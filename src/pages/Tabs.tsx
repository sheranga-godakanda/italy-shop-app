import {
    IonTabs,
    IonRouterOutlet,
    IonTabBar,
    IonTabButton,
    IonIcon,
    IonLabel,
  } from "@ionic/react";
  import { Route, Redirect } from "react-router-dom";
  import { ellipse, square, triangle } from "ionicons/icons";
  

import Categories from "./Categories";
import Shop from "./Shop";
import Profile from "./Profile";
import Favourites from "./Favourites";
  
  const Tabs: React.FC = () => {
    return (
      <IonTabs>
        <IonRouterOutlet>
          <Route exact path="/tabs/Shop" component={Shop} />
          <Route exact path="/tabs/Favourites" component={Favourites} />
          <Route exact path="/tabs/Categories" component={Categories} />
          <Route exact path="/tabs/Profile" component={Profile} />
          <Redirect exact from="/tabs" to="/tabs/Shop" />

        </IonRouterOutlet>
  
        <IonTabBar slot="bottom">
          <IonTabButton tab="Shop" href="/tabs/Shop">
            <IonIcon icon={triangle} />
            <IonLabel>Shop</IonLabel>
          </IonTabButton>

          <IonTabButton tab="Favourites" href="/tabs/Favourites">
            <IonIcon icon={ellipse} />
            <IonLabel>Favourites</IonLabel>
          </IonTabButton>
  
          <IonTabButton tab="Categories" href="/tabs/Categories">
            <IonIcon icon={square} />
            <IonLabel>Categories</IonLabel>
          </IonTabButton>

          <IonTabButton tab="Profile" href="/tabs/Profile">
            <IonIcon icon={triangle} />
            <IonLabel>Profile</IonLabel>
          </IonTabButton>
        </IonTabBar>
      </IonTabs>
    );
  };
  
  export default Tabs;
  