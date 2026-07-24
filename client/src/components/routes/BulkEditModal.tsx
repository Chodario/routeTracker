import { useState, memo } from 'react';
import { sportGrades, boulderGrades } from '../../utils/gradeUtils';

interface BulkEditModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (updates: any) => void;
    selectedCount: number;
    isLoading?: boolean;
    availableRouteTypes?: string[];
}

const BulkEditModal = memo(function BulkEditModal({
    isOpen,
    onClose,
    onSave,
    selectedCount,
    isLoading = false,
    availableRouteTypes = ['sport', 'boulder', 'trad', 'toprope'],
}: BulkEditModalProps) {
    const [formData, setFormData] = useState({
        route_type: '',
        grade: '',
        style: '',
        crag: '',
        city: '',
        country: '',
        belayer: '',
        visibility: '',
        comment: '',
    });

    const [routeType, setRouteType] = useState('sport');

    const handleChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = () => {
        // ✅ Filter out empty fields
        const updates = Object.fromEntries(
            Object.entries(formData).filter(([_, value]) => value.trim() !== '')
        );
        
        if (Object.keys(updates).length === 0) {
            alert('Please fill in at least one field to update.');
            return;
        }
        
        onSave(updates);
    };

    const handleClose = () => {
        setFormData({
            route_type: '',
            grade: '',
            style: '',
            crag: '',
            city: '',
            country: '',
            belayer: '',
            visibility: '',
            comment: '',
        });
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto ml-0 md:ml-[150px] mb-[72px] md:mb-0">
                {/* Header */}
                <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white border-b border-gray-200 rounded-t-xl">
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                            Bulk Edit {selectedCount} Routes
                        </h3>
                        <p className="text-sm text-gray-500">
                            Only fields with values will be updated. Leave empty to keep original.
                        </p>
                    </div>
                    <button
                        onClick={handleClose}
                        className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }} className="p-6 space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Route Type */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Route Type
                                <span className="text-xs text-gray-400 ml-2">(optional)</span>
                            </label>
                            <select
                                value={formData.route_type}
                                onChange={(e) => {
                                    setFormData(prev => ({ ...prev, route_type: e.target.value }));
                                    setRouteType(e.target.value);
                                }}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="">Leave unchanged</option>
                                {availableRouteTypes.map((type) => (
                                    <option key={type} value={type}>
                                        {type.charAt(0).toUpperCase() + type.slice(1)}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Grade */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Grade
                                <span className="text-xs text-gray-400 ml-2">(optional)</span>
                            </label>
                            <input
                                type="text"
                                list="grade-options"
                                value={formData.grade}
                                onChange={(e) => {
                                    setFormData(prev => ({ ...prev, grade: e.target.value }));
                                    setRouteType(prev => prev);
                                }}
                                placeholder="Leave empty to keep original"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                            <datalist id="grade-options">
                                {routeType === 'boulder' 
                                    ? boulderGrades.map(g => <option key={g} value={g} />)
                                    : sportGrades.map(g => <option key={g} value={g} />)
                                }
                            </datalist>
                            <p className="mt-1 text-xs text-gray-400">
                                {routeType === 'boulder' ? 'V0-V17' : 'Sport/Trad grades'}
                            </p>
                        </div>

                        {/* Style */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Style
                                <span className="text-xs text-gray-400 ml-2">(optional)</span>
                            </label>
                            <select
                                value={formData.style}
                                onChange={(e) => setFormData(prev => ({ ...prev, style: e.target.value }))}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="">Leave unchanged</option>
                                <option value="onsight">Onsight</option>
                                <option value="flash">Flash</option>
                                <option value="red_point">Red Point</option>
                                <option value="hang_dog">Hang Dog</option>
                            </select>
                        </div>

                        {/* Visibility */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Visibility
                                <span className="text-xs text-gray-400 ml-2">(optional)</span>
                            </label>
                            <select
                                value={formData.visibility}
                                onChange={(e) => setFormData(prev => ({ ...prev, visibility: e.target.value }))}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="">Leave unchanged</option>
                                <option value="public">Public</option>
                                <option value="private">Private</option>
                                <option value="shared">Shared</option>
                            </select>
                        </div>
                    </div>

                    {/* Location Fields */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Country
                                <span className="text-xs text-gray-400 ml-2">(optional)</span>
                            </label>
                            <input
                                type="text"
                                value={formData.country}
                                onChange={(e) => setFormData(prev => ({ ...prev, country: e.target.value }))}
                                placeholder="Leave empty to keep original"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                City
                                <span className="text-xs text-gray-400 ml-2">(optional)</span>
                            </label>
                            <input
                                type="text"
                                value={formData.city}
                                onChange={(e) => setFormData(prev => ({ ...prev, city: e.target.value }))}
                                placeholder="Leave empty to keep original"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Crag
                                <span className="text-xs text-gray-400 ml-2">(optional)</span>
                            </label>
                            <input
                                type="text"
                                value={formData.crag}
                                onChange={(e) => setFormData(prev => ({ ...prev, crag: e.target.value }))}
                                placeholder="Leave empty to keep original"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                    </div>

                    {/* Belayer */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Belayer
                            <span className="text-xs text-gray-400 ml-2">(optional)</span>
                        </label>
                        <input
                            type="text"
                            value={formData.belayer}
                            onChange={(e) => setFormData(prev => ({ ...prev, belayer: e.target.value }))}
                            placeholder="Leave empty to keep original"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>

                    {/* Comment */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Comment
                            <span className="text-xs text-gray-400 ml-2">(optional)</span>
                        </label>
                        <textarea
                            value={formData.comment}
                            onChange={(e) => setFormData(prev => ({ ...prev, comment: e.target.value }))}
                            placeholder="Leave empty to keep original"
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>

                    {/* Info Box */}
                    <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                        <p className="text-sm text-blue-800">
                            ⚡ <span className="font-medium">{selectedCount}</span> routes will be updated.
                            Only fields with values will be changed.
                        </p>
                    </div>

                    {/* Actions */}
                    <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                        <button
                            type="button"
                            onClick={handleClose}
                            className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                        >
                            {isLoading ? (
                                <>
                                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                    </svg>
                                    Updating...
                                </>
                            ) : (
                                `Update ${selectedCount} Routes`
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
});

export default BulkEditModal;