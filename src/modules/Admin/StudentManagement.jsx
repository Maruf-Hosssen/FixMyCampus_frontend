
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

import {
    UserPlus,
    HardHat,
    Loader2,
    Mail,
    Trash2,
    X,
    AlertCircle,
} from "lucide-react";

import PageTransition from "../../Components/PageTransition";
import EmptyState from "../../Components/EmptyState";

import { toast } from "react-toastify";

import {
    useCreateStudentMutation,
    useDeleteByIdMutation,
    useGetAllStudentsQuery,
} from "../../redux/auth/auth.api";

export default function StudentManagement() {
    const [showAddForm, setShowAddForm] = useState(false);
    const [deleteId, setDeleteId] = useState(null);

    // Form state
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        studentId: "",
        department: "",
    });

    // Get all students
    const {
        data: studentsResponse,
        isLoading: loading,
        isError,
        error,
    } = useGetAllStudentsQuery();

    const studentList = Array.isArray(studentsResponse?.data)
        ? studentsResponse.data
        : [];

    // RTK Query mutations
    const [createStudent, { isLoading: submitting }] =
        useCreateStudentMutation();

    const [deleteStudent, { isLoading: deleting }] =
        useDeleteByIdMutation();

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Reset form
    const resetForm = () => {
        setForm({
            name: "",
            email: "",
            password: "",
            studentId: "",
            department: "",
        });
    };

    // Handle student creation
    const handleCreate = async (e) => {
        e.preventDefault();

        // Validate all fields
        if (
            !form.name.trim() ||
            !form.email.trim() ||
            !form.password.trim() ||
            !form.studentId.trim() ||
            !form.department.trim()
        ) {
            toast.error("Please fill in all fields");
            return;
        }

        try {
            // Prepare student data
            const studentData = {
                name: form.name.trim(),
                email: form.email.trim().toLowerCase(),
                password: form.password,
                studentId: form.studentId.trim(),
                department: form.department,
            };

            console.log("Student data:", studentData);

            // Send request to backend
            const result = await createStudent(studentData).unwrap();

            console.log("Created student:", result);

            toast.success("Student account created successfully!");

            // Reset form
            resetForm();

            // Close form
            setShowAddForm(false);

        } catch (error) {
            console.error("Create student error:", error);

            toast.error(
                error?.data?.message ||
                error?.message ||
                "Failed to create student account"
            );
        }
    };

    // Handle student deletion
    const handleDelete = async () => {
        if (!deleteId) return;

        try {
            await deleteStudent(deleteId).unwrap();

            toast.success("Student account deleted successfully!");

            setDeleteId(null);

        } catch (error) {
            console.error("Delete student error:", error);

            toast.error(
                error?.data?.message ||
                error?.message ||
                "Failed to delete student account"
            );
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
                                Student Management
                            </h1>

                            <p className="text-base-content/60 text-sm mt-1">
                                Create and manage student accounts.
                            </p>
                        </div>

                        <button
                            onClick={() => setShowAddForm((prev) => !prev)}
                            className="btn btn-primary btn-sm gap-2 self-start"
                        >
                            <UserPlus className="w-4 h-4" />

                            {showAddForm ? "Cancel" : "Add Student"}
                        </button>
                    </div>

                    {/* Admin Navigation */}
                    <div className="flex gap-2 border-b border-base-300 pb-px">

                        <Link
                            to="/admin"
                            className="btn btn-ghost btn-sm"
                        >
                            Complaints
                        </Link>

                        <Link
                            to="/users/create-student"
                            className="btn btn-sm btn-active"
                        >
                            Students
                        </Link>

                    </div>

                    {/* Create Student Form */}
                    <AnimatePresence>
                        {showAddForm && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden"
                            >

                                <div className="card bg-base-100 shadow border border-base-300">

                                    <div className="card-body p-5 md:p-6 gap-4">

                                        <h2 className="card-title text-lg">
                                            Create New Student Account
                                        </h2>

                                        <form
                                            onSubmit={handleCreate}
                                            className="flex flex-col gap-4"
                                        >

                                            {/* Name and Email */}
                                            <div className="grid sm:grid-cols-2 gap-4">

                                                {/* Full Name */}
                                                <div className="form-control">

                                                    <label
                                                        htmlFor="student-name"
                                                        className="label"
                                                    >
                                                        <span className="label-text font-medium">
                                                            Full Name
                                                        </span>
                                                    </label>

                                                    <input
                                                        type="text"
                                                        id="student-name"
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
                                                        htmlFor="student-email"
                                                        className="label"
                                                    >
                                                        <span className="label-text font-medium">
                                                            Email
                                                        </span>
                                                    </label>

                                                    <input
                                                        type="email"
                                                        id="student-email"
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

                                            {/* Student ID and Department */}
                                            <div className="grid sm:grid-cols-2 gap-4">

                                                {/* Student ID */}
                                                <div className="form-control">

                                                    <label
                                                        htmlFor="student-id"
                                                        className="label"
                                                    >
                                                        <span className="label-text font-medium">
                                                            Student ID
                                                        </span>
                                                    </label>

                                                    <input
                                                        type="text"
                                                        id="student-id"
                                                        name="studentId"
                                                        value={form.studentId}
                                                        onChange={handleChange}
                                                        placeholder="Example: 241400024"
                                                        className="input input-bordered w-full"
                                                        required
                                                    />

                                                </div>

                                                {/* Department */}
                                                <div className="form-control">

                                                    <label
                                                        htmlFor="student-department"
                                                        className="label"
                                                    >
                                                        <span className="label-text font-medium">
                                                            Department
                                                        </span>
                                                    </label>

                                                    <select
                                                        id="student-department"
                                                        name="department"
                                                        value={form.department}
                                                        onChange={handleChange}
                                                        className="select select-bordered w-full"
                                                        required
                                                    >

                                                        <option value="" disabled>
                                                            Select department
                                                        </option>

                                                        <option value="CSE">
                                                            Computer Science & Engineering
                                                        </option>

                                                        <option value="EEE">
                                                            Electrical & Electronic Engineering
                                                        </option>

                                                        <option value="BBA">
                                                            Business Administration
                                                        </option>

                                                        <option value="English">
                                                            English
                                                        </option>

                                                        <option value="Law">
                                                            Law
                                                        </option>

                                                    </select>

                                                </div>

                                            </div>

                                            {/* Password */}
                                            <div className="form-control max-w-sm">

                                                <label
                                                    htmlFor="student-password"
                                                    className="label"
                                                >
                                                    <span className="label-text font-medium">
                                                        Temporary Password
                                                    </span>
                                                </label>

                                                <input
                                                    type="password"
                                                    id="student-password"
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

                    {/* Student Accounts Table */}
                    <div className="card bg-base-100 shadow border border-base-300">

                        <div className="card-body p-5 md:p-6 gap-4">

                            <div className="flex items-center justify-between">

                                <h2 className="font-semibold">
                                    Student Accounts
                                </h2>

                                <span className="badge badge-ghost badge-sm">
                                    {studentList.length}
                                </span>

                            </div>

                            {/* Loading */}
                            {loading ? (

                                <div className="space-y-3">

                                    {[...Array(3)].map((_, i) => (
                                        <div
                                            key={i}
                                            className="flex items-center gap-4 p-3"
                                        >
                                            <div className="skeleton w-10 h-10 rounded-full" />

                                            <div className="flex-1 space-y-2">
                                                <div className="skeleton h-4 w-32" />
                                                <div className="skeleton h-3 w-48" />
                                            </div>

                                            <div className="skeleton h-8 w-20" />
                                        </div>
                                    ))}

                                </div>

                            ) : isError ? (

                                <div className="alert alert-error">
                                    <AlertCircle className="w-5 h-5" />

                                    <span>
                                        {error?.data?.message ||
                                            "Failed to load student accounts."}
                                    </span>
                                </div>

                            ) : studentList.length === 0 ? (

                                <EmptyState
                                    title="No student accounts yet"
                                    message="Click 'Add Student' to create the first student account."
                                    lottieName="empty"
                                />

                            ) : (

                                <div className="overflow-x-auto">

                                    <table className="table table-zebra">

                                        <thead>
                                            <tr>
                                                <th>Name</th>
                                                <th>Student ID</th>
                                                <th>Email</th>
                                                <th>Department</th>
                                                <th className="text-right">
                                                    Actions
                                                </th>
                                            </tr>
                                        </thead>

                                        <tbody>

                                            <AnimatePresence mode="popLayout">

                                                {studentList.map((student) => (

                                                    <motion.tr
                                                        key={student._id}
                                                        layout
                                                        initial={{
                                                            opacity: 0,
                                                            y: 10,
                                                        }}
                                                        animate={{
                                                            opacity: 1,
                                                            y: 0,
                                                        }}
                                                        exit={{
                                                            opacity: 0,
                                                            x: -20,
                                                        }}
                                                        transition={{
                                                            duration: 0.2,
                                                        }}
                                                    >

                                                        {/* Name */}
                                                        <td>
                                                            <div className="flex items-center gap-3">

                                                                <div className="w-9 h-9 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                                                                    <HardHat className="w-4 h-4 text-accent" />
                                                                </div>

                                                                <span className="font-medium">
                                                                    {student.name}
                                                                </span>

                                                            </div>
                                                        </td>

                                                        {/* Student ID */}
                                                        <td>
                                                            <span className="font-medium">
                                                                {student.studentId || "N/A"}
                                                            </span>
                                                        </td>

                                                        {/* Email */}
                                                        <td>
                                                            <span className="flex items-center gap-1.5 text-sm text-base-content/70">
                                                                <Mail className="w-3.5 h-3.5" />
                                                                {student.email}
                                                            </span>
                                                        </td>

                                                        {/* Department */}
                                                        <td>
                                                            <span className="badge badge-outline">
                                                                {student.department || "N/A"}
                                                            </span>
                                                        </td>

                                                        {/* Actions */}
                                                        <td className="text-right">

                                                            <button
                                                                onClick={() => setDeleteId(student._id)}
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

            {/* Delete Confirmation Modal */}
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
                            initial={{
                                opacity: 0,
                                scale: 0.95,
                                y: 20,
                            }}
                            animate={{
                                opacity: 1,
                                scale: 1,
                                y: 0,
                            }}
                            exit={{
                                opacity: 0,
                                scale: 0.95,
                                y: 20,
                            }}
                            transition={{ duration: 0.2 }}
                            className="modal-box max-w-sm"
                            onClick={(e) => e.stopPropagation()}
                        >

                            <button
                                onClick={() => setDeleteId(null)}
                                disabled={deleting}
                                className="btn btn-sm btn-circle btn-ghost absolute right-3 top-3"
                                aria-label="Close"
                            >
                                <X className="w-4 h-4" />
                            </button>

                            <div className="flex flex-col items-center text-center py-2">

                                <div className="w-14 h-14 rounded-full bg-error/10 flex items-center justify-center mb-3">
                                    <AlertCircle className="w-7 h-7 text-error" />
                                </div>

                                <h3 className="text-lg font-bold">
                                    Delete this student account?
                                </h3>

                                <p className="text-sm text-base-content/60 mt-1">
                                    Complaints assigned to this person will
                                    become unassigned. This cannot be undone.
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

                        <div
                            className="modal-backdrop"
                            onClick={() => !deleting && setDeleteId(null)}
                        />

                    </motion.div>

                )}

            </AnimatePresence>

        </div>
    );
}
