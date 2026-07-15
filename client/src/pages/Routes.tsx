import RoutesTopBar from "../components/RoutesTopBar";
import { useState } from "react";
import AddRouteModal from '../components/AddRouteModal';
import { createRoute } from '../services/routeApi';

function MyRoutes() {

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [routes, setRoutes] = useState([]);

    const handleAddRoute = () => {
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    const handleSubmitRoute = async (data: any) => {

        setIsLoading(true);

        try {

            const result = await createRoute(data);
            console.log('Route created:', result);
            
            setRoutes(prev => [result.route, ...prev]);
            
            setIsModalOpen(false);

        } catch (error) {

            console.error('Failed to create route:', error);
            alert('Failed to create route. Please try again.');

        } finally {

            setIsLoading(false);
        }
    };

    return (
        <div className="w-full h-full">
            <RoutesTopBar onAddRoute={handleAddRoute}/>
            <div>Routes</div>
            <AddRouteModal 
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                onSubmit={handleSubmitRoute}
                isLoading={isLoading}
            />
        </div>
    )
}

export default MyRoutes;
