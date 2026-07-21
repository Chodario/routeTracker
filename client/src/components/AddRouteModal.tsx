import { useState } from 'react';
import { useForm } from 'react-hook-form';

interface AddRouteModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: any) => void;
    isLoading?: boolean;
}

interface RouteFormData {
    name: string;
    grade: string;
    route_type: string;
    style: string;
    route_date: string;
    height: number | null;
    crag: string;
    city: string;
    country: string;
    belayer: string;
    comment: string;
    visibility: string;
}

function AddRouteModal({ isOpen, onClose, onSubmit, isLoading }: AddRouteModalProps) {

    const { register, handleSubmit, reset, formState: { errors } } = useForm<RouteFormData>();

    const handleClose = () => {
        reset();
        onClose();
    };

    const handleFormSubmit = (data: RouteFormData) => {
        onSubmit(data);
        reset();
    };

    if (!isOpen) return null;

    return (
        <>
            <div 
                className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
                onClick={handleClose}
            />
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                <div 
                    className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-xl shadow-2xl"
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="sticky top-0 flex items-center justify-between px-6 py-[11px] bg-white shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)]">
                        <h2 className="text-xl font-bold text-gray-700">Add New Route</h2>
                        <button
                            onClick={handleClose}
                            className="w-[30px] h-[30px] flex items-center justify-center text-gray-400 cursor-pointer hover:text-gray-600 transition-colors rounded-lg hover:bg-gray-100"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    <form onSubmit={handleSubmit(handleFormSubmit)} className="p-6 space-y-4">
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            
                            <div className="col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Route Name <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    {...register('name', { required: 'Route name is required' })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="Enter route name"
                                />
                                {errors.name && (
                                    <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Grade <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    {...register('grade', { required: 'Grade is required' })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="7a+, V4, etc."
                                />
                                {errors.grade && (
                                    <p className="mt-1 text-sm text-red-500">{errors.grade.message}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Route Type <span className="text-red-500">*</span>
                                </label>
                                <select
                                    {...register('route_type', { required: 'Route type is required' })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                >
                                    <option value="">Select type...</option>
                                    <option value="sport">Sport</option>
                                    <option value="boulder">Boulder</option>
                                    <option value="trad">Trad</option>
                                    <option value="toprope">Toprope</option>
                                </select>
                                {errors.route_type && (
                                    <p className="mt-1 text-sm text-red-500">{errors.route_type.message}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Style <span className="text-red-500">*</span>
                                </label>
                                <select
                                    {...register('style', { required: 'Style is required' })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                >
                                    <option value="">Select style...</option>
                                    <option value="onsight">Onsight</option>
                                    <option value="flash">Flash</option>
                                    <option value="red_point">Red Point</option>
                                    <option value="red_point_2">{'Red Point (2nd try)'}</option>
                                </select>
                                {errors.style && (
                                    <p className="mt-1 text-sm text-red-500">{errors.style.message}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Date Climbed</label>
                                <input
                                    type="date"
                                    {...register('route_date')}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Height (meters)</label>
                                <input
                                    type="number"
                                    {...register('height', { min: 0 })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="e.g., 15"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Crag</label>
                                <input
                                    type="text"
                                    {...register('crag')}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="Crag name"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                                <input
                                    type="text"
                                    {...register('city')}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="City"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                                <input
                                    type="text"
                                    {...register('country')}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="Country"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Belayer</label>
                            <input
                                type="text"
                                {...register('belayer')}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Who belayed you?"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Comment</label>
                            <textarea
                                {...register('comment')}
                                rows={3}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Any notes about this route?"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Visibility</label>
                            <select
                                {...register('visibility')}
                                className="w-full px-2 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                defaultValue="private"
                            >
                                <option value="private">Private</option>
                                <option value="public">Public</option>
                                <option value="shared">Shared</option>
                            </select>
                        </div>

                        <div className="flex justify-end gap-3 pt-4">
                            <button
                                type="button"
                                onClick={handleClose}
                                className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 active:bg-gray-300 transition-colors cursor-pointer"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="px-4 py-2 font-medium text-white bg-blue-500 rounded-lg hover:bg-blue-600 active:bg-blue-700 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                            >
                                {isLoading ? 'Saving' : 'Save Route'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}

export default AddRouteModal;