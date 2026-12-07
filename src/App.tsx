import { IonApp, IonRouterOutlet, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { Navigate, Route } from 'react-router-dom';

import './theme.scss'
import Home, { Dashboard } from './pages/Home/Home';
import Caldeiraria from './pages/Production/Caldeiraria';
import Reports from './pages/Reports/Reports';
import Usinagem from './pages/Production/Usinagem';
import ItemPreview from './pages/ItemPreview';

setupIonicReact();

const App: React.FC = () => (
    <IonApp>
        <IonReactRouter>
            <IonRouterOutlet>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/production/caldeiraria" element={<Caldeiraria />} />
                <Route path="/production/usinagem" element={<Usinagem />} />
                <Route path="/reports" element={<Reports />} />
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/item/*" element={<ItemPreview />} />
                <Route path="*" element={<Home />} />
                <Route path='/404' element={<Home />} />
            </IonRouterOutlet>
        </IonReactRouter>
    </IonApp>
);

export default App;