
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    UserPlus,
    HardHat,
    Loader2,
    Mail,
    Trash2,
    X,
    AlertCircle,
} from 'lucide-react';

import PageTransition from '../../Components/PageTransition';
import { toast } from 'react-toastify';

import { useCreateStaffMutation, useDeleteByIdMutation, useGetAllStaffQuery } from '../../redux/auth/auth.api';
import EmptyState from '../../Components/EmptyState';

export default function StaffManagementPage() {


    const [showAddForm, setShowAddForm] = useState(false);

    const [deleteId, setDeleteId] = useState(null);

    // Form state
    const [form, setForm] = useState({
        name: '',
        email: '',
        password: '',
    });

    // RTK Query mutation
    const {
        data: staffResponse,
        isLoading: loading,

    } = useGetAllStaffQuery();

    const staffList = Array.isArray(staffResponse?.data)
        ? staffResponse.data
        : [];

        
    const [createStaff, { isLoading: submitting }] = useCreateStaffMutation();
    const [deleteStaff, { isLoading: deleting }] = useDeleteByIdMutation();

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Handle form submission
    const handleCreate = async (e) => {
        e.preventDefault();

        console.log('Form data:', form);

        // Basic validation
        if (
            !form.name.trim() ||
            !form.email.trim() ||
            !form.password.trim()
        ) {
            toast.error('Please fill in all fields');
            return;
        }

        try {
            const staffData = {
                name: form.name.trim(),
                email: form.email.trim().toLowerCase(),
                password: form.password,
            };

            const result = await createStaff(staffData).unwrap();

            console.log('Created staff:', result);

            toast.success('Staff account created successfully!');

            // Reset form after successful submission
            setForm({
                name: ' ',
                email: '',
                password: '',
            });

            setShowAddForm(false);

        } catch (error) {
            console.error('Create staff error:', error);

            toast.error(
                error?.data?.message ||
                error?.message ||
                'Failed to create staff account'
            );
        }
    };

    const handleDelete = async () => {
        try {
            await deleteStaff(deleteId).unwrap();
            toast.success('Staff account deleted');
            setDeleteId(null);
        } catch (err) {
            toast.error(err, 'Failed to delete staff account');
        }
    };



    return (
        <div className="min-h-screen bg-base-200">

            <PageTransition>
                <div className="max-w-5xl mx-auto px-4 lg:px-8 py-6 md:py-8 space-y-6">

                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-2xl font-bold flex items-center gap-2">
                                <HardHat className="w-6 h-6 text-accent" />
                                Staff Management
                            </h1>

                            <p className="text-base-content/60 text-sm mt-1">
                                Create and manage maintenance staff accounts.
                            </p>
                        </div>

                        <button
                            onClick={() => setShowAddForm((prev) => !prev)}
                            className="btn btn-primary btn-sm gap-2 self-start"
                        >
                            <UserPlus className="w-4 h-4" />
                            {showAddForm ? 'Cancel' : 'Add Staff'}
                        </button>
                    </div>

                    {/* Admin sub-navigation */}
                    <div className="flex gap-2 border-b border-base-300 pb-px">
                        <Link
                            to="/admin"
                            className="btn btn-ghost btn-sm"
                        >
                            Complaints
                        </Link>

                        <Link
                            to={`/users/create-staff`}
                            className="btn btn-sm btn-active"
                        >
                            Staff
                        </Link>
                    </div>

                    {/* Create Staff Form */}
                    <AnimatePresence>
                        {showAddForm && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden"
                            >
                                <div className="card bg-base-100 shadow border border-base-300">
                                    <div className="card-body p-5 md:p-6 gap-4">

                                        <h2 className="card-title text-lg">
                                            Create New Staff Account
                                        </h2>

                                        <form
                                            onSubmit={handleCreate}
                                            className="flex flex-col gap-4"
                                        >
                                            <div className="grid sm:grid-cols-2 gap-4">

                                                {/* Name */}
                                                <div className="form-control">
                                                    <label
                                                        htmlFor="staff-name"
                                                        className="label"
                                                    >
                                                        <span className="label-text font-medium">
                                                            Full Name
                                                        </span>
                                                    </label>

                                                    <input
                                                        type="text"
                                                        id="staff-name"
                                                        name="name"
                                                        value={form.name}
                                                        onChange={handleChange}
                                                        placeholder="Enter full name"
                                                        className="input input-bordered w-full"
                                                        autoComplete="name"
                                                        required
                                                    />
                                                </div>

                                                {/* Email */}
                                                <div className="form-control">
                                                    <label
                                                        htmlFor="staff-email"
                                                        className="label"
                                                    >
                                                        <span className="label-text font-medium">
                                                            Email
                                                        </span>
                                                    </label>

                                                    <input
                                                        type="email"
                                                        id="staff-email"
                                                        name="email"
                                                        value={form.email}
                                                        onChange={handleChange}
                                                        placeholder="you@fmc.edu"
                                                        className="input input-bordered w-full"
                                                        autoComplete="email"
                                                        required
                                                    />
                                                </div>
                                            </div>

                                            {/* Password */}
                                            <div className="form-control max-w-sm">
                                                <label
                                                    htmlFor="staff-password"
                                                    className="label"
                                                >
                                                    <span className="label-text font-medium">
                                                        Temporary Password
                                                    </span>
                                                </label>

                                                <input
                                                    type="password"
                                                    id="staff-password"
                                                    name="password"
                                                    value={form.password}
                                                    onChange={handleChange}
                                                    placeholder="Enter temporary password"
                                                    className="input input-bordered w-full"
                                                    autoComplete="new-password"
                                                    required
                                                />
                                            </div>

                                            {/* Submit Button */}
                                            <button
                                                type="submit"
                                                disabled={submitting}
                                                className="btn btn-primary gap-2 self-start"
                                            >
                                                {submitting ? (
                                                    <>
                                                        <Loader2 className="w-4 h-4 animate-spin" />
                                                        Creating...
                                                    </>
                                                ) : (
                                                    <>
                                                        <UserPlus className="w-4 h-4" />
                                                        Create Account
                                                    </>
                                                )}
                                            </button>
                                        </form>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className="card bg-base-100 shadow border border-base-300">
                        <div className="card-body p-5 md:p-6 gap-4">
                            <div className="flex items-center justify-between">
                                <h2 className="font-semibold">Staff Accounts</h2>
                                <span className="badge badge-ghost badge-sm">{staffList.length}</span>
                            </div>

                            {loading ? (
                                <div className="space-y-3">
                                    {[...Array(3)].map((_, i) => (
                                        <div key={i} className="flex items-center gap-4 p-3">
                                            <div className="skeleton w-10 h-10 rounded-full" />
                                            <div className="flex-1 space-y-2">
                                                <div className="skeleton h-4 w-32" />
                                                <div className="skeleton h-3 w-48" />
                                            </div>
                                            <div className="skeleton h-8 w-20" />
                                        </div>
                                    ))}
                                </div>
                            ) : staffList.length === 0 ? (
                                <EmptyState
                                    title="No staff accounts yet"
                                    message="Click 'Add Staff' to create the first maintenance staff account."
                                    lottieName="empty"
                                />
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="table table-zebra">
                                        <thead>
                                            <tr>
                                                <th>Name</th>
                                                <th>Email</th>
                                                <th className="text-right">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <AnimatePresence mode="popLayout">
                                                {staffList.map((staff) => (
                                                    <motion.tr
                                                        key={staff._id}
                                                        layout
                                                        initial={{ opacity: 0, y: 10 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        exit={{ opacity: 0, x: -20 }}
                                                        transition={{ duration: 0.2 }}
                                                    >
                                                        <td>
                                                            <div className="flex items-center gap-3">
                                                                <div className="w-9 h-9 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                                                                    <HardHat className="w-4 h-4 text-accent" />
                                                                </div>
                                                                <span className="font-medium">{staff.name}</span>
                                                            </div>
                                                        </td>
                                                        <td>
                                                            <span className="flex items-center gap-1.5 text-sm text-base-content/70">
                                                                <Mail className="w-3.5 h-3.5" />
                                                                {staff.email}
                                                            </span>
                                                        </td>
                                                        <td className="text-right">
                                                            <button
                                                                onClick={() => setDeleteId(staff._id)}
                                                                className="btn btn-ghost btn-xs text-error gap-1"
                                                            >
                                                                <Trash2 className="w-3.5 h-3.5" />
                                                                Delete
                                                            </button>
                                                        </td>
                                                    </motion.tr>
                                                ))}
                                            </AnimatePresence>
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

            </PageTransition>


            {/* Delete confirmation modal */}
            <AnimatePresence>
                {deleteId && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        className="modal modal-open"
                        role="dialog"
                        aria-modal="true"
                        onClick={() => !deleting && setDeleteId(null)}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            transition={{ duration: 0.2 }}
                            className="modal-box max-w-sm"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={() => setDeleteId(null)}
                                className="btn btn-sm btn-circle btn-ghost absolute right-3 top-3"
                                aria-label="Close"
                            >
                                <X className="w-4 h-4" />
                            </button>
                            <div className="flex flex-col items-center text-center py-2">
                                <div className="w-14 h-14 rounded-full bg-error/10 flex items-center justify-center mb-3">
                                    <AlertCircle className="w-7 h-7 text-error" />
                                </div>
                                <h3 className="text-lg font-bold">Delete this staff account?</h3>
                                <p className="text-sm text-base-content/60 mt-1">
                                    Complaints assigned to this person will become unassigned. This cannot be undone.
                                </p>
                                <div className="flex gap-2 mt-5 w-full">
                                    <button
                                        onClick={() => setDeleteId(null)}
                                        disabled={deleting}
                                        className="btn btn-ghost flex-1"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleDelete}
                                        disabled={deleting}
                                        className="btn btn-error gap-1 flex-1"
                                    >
                                        {deleting ? (
                                            <Loader2 className="w-4 h-4 animate-spin" />
                                        ) : (
                                            <Trash2 className="w-4 h-4" />
                                        )}
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                        <div className="modal-backdrop" onClick={() => !deleting && setDeleteId(null)} />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
