import { useState } from "react";
import { Eye, EyeOff, GraduationCap, BookOpenCheck } from "lucide-react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";

const roles = [
	{ id: "student", label: "Student", icon: GraduationCap },
	{ id: "teacher", label: "Teacher", icon: BookOpenCheck },
];

export default function Login() {
	const navigate = useNavigate();
	const [role, setRole] = useState("student");
	const [showPassword, setShowPassword] = useState(false);
	const [notice, setNotice] = useState("");
	const [isSubmitting, setIsSubmitting] = useState(false);

	async function handleSubmit(event) {
		event.preventDefault(); 
		//What happens without event.preventDefault()
			// The browser collects all input values inside the form.
			// It sends them as an HTTP request (a GET request appending ?username=faseehakv to your URL bar, or a POST request if specified).
			// It refreshes the entire webpage, which wipes out your React state, cancels any running JavaScript (like your Firebase upload or login request), and closes your modal.
		
		setNotice("");
		setIsSubmitting(true);

		const formData = new FormData(event.currentTarget);
		const username = String(formData.get("username") ?? "").trim().toLowerCase();
		const password = String(formData.get("password") ?? "");
		
		const email = `${username}${role}@gmail.com`;

		try {
			await signInWithEmailAndPassword(auth, email, password);
			navigate(role === "teacher" ? "/teacher" : "/student", { replace: true });
		} catch (error) {
			const messages = {
				"auth/invalid-credential": "Username or password is incorrect.",
				"auth/invalid-email": "Enter a valid username using letters or numbers.",
				"auth/too-many-requests": "Too many attempts. Please wait and try again.",
				"auth/network-request-failed": "Unable to connect. Check your internet connection and try again.",
				"auth/operation-not-allowed": "Email and password sign-in is not enabled for this Firebase project.",
			};
			setNotice(messages[error.code] ?? "Unable to sign in. Please contact the Academy for help.");
		} finally {
			setIsSubmitting(false);
		}
	}

	return (
		<main className="min-h-screen px-5 pb-16 pt-32 md:pt-36">
			<section className="mx-auto w-full max-w-md">
				
                <div className="mb-8 text-center">
					<p className="text-sm font-bold uppercase tracking-[0.18em] text-[#C58B13]">
						Bait An Noor Academy
					</p>
					<h1 className="mt-3 text-3xl font-bold text-gray-900">Welcome back</h1>
					<p className="mt-2 text-gray-600">Choose your account type to sign in.</p>
				</div>

				<div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
					<div className="grid grid-cols-2 gap-2 rounded-xl bg-gray-100 p-1" role="radiogroup" aria-label="Account type">
						{roles.map(({ id, label, icon: Icon }) => (
							<button
								key={id} //Gives React a unique identifier for each item in the list.
								type="button"
								role="radio" //Indicates that this button is part of a radio group.
								aria-checked={role === id} //Indicates whether this button is currently selected for screen readers.
								onClick={() => {
									setRole(id);
									setNotice("");
								}}
								className={`flex min-h-11 items-center justify-center gap-2 rounded-lg px-3 text-sm font-semibold transition-colors ${
									role === id
										? "bg-white text-[#39338b] shadow-sm"
										: "text-gray-600 hover:text-gray-900"
								}`}
							>
								<Icon className="h-4 w-4" aria-hidden="true" />
								{label}
							</button>
						))}
					</div>

					<form className="mt-7 space-y-5" onSubmit={handleSubmit}>
						<div>
							<label htmlFor="username" className="mb-2 block text-sm font-semibold text-gray-800">
								Username
							</label>
							<input
								id="username"
								name="username"
								type="text"
								autoComplete="username"
								required
								placeholder="Enter your username"
								className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-[#C58B13] focus:ring-2 focus:ring-[#D4A037]/20"
							/>
							
						</div>

						<div>
							<label htmlFor="password" className="mb-2 block text-sm font-semibold text-gray-800">
								Password
							</label>
							<div className="relative">
								<input
									id="password"
									name="password"
									type={showPassword ? "text" : "password"}
									autoComplete="current-password"
									required
									placeholder="Enter your password"
									className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-12 text-gray-900 outline-none transition focus:border-[#C58B13] focus:ring-2 focus:ring-[#D4A037]/20"
								/>
								<button
									type="button"
									onClick={() => setShowPassword((visible) => !visible)}
									aria-label={showPassword ? "Hide password" : "Show password"}
									className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-gray-500 hover:text-gray-800"
								>
									{showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
								</button>
							</div>
						</div>

						<button
							type="submit"
							disabled={isSubmitting}
							className="w-full rounded-lg bg-[#db9f2f] px-4 py-3 font-bold text-white transition-colors hover:bg-[#bf8b28] focus:outline-none focus:ring-2 focus:ring-[#D4A037] focus:ring-offset-2"
						>
							{isSubmitting ? "Signing in..." : `Sign in as ${role}`}
						</button>
						{notice && (
							<p className="rounded-lg bg-[#FFF4DD] px-4 py-3 text-sm leading-6 text-gray-700" role="status">
								{notice}
							</p>
						)}
					</form>
				</div>

				<p className="mt-6 text-center text-sm text-gray-600">
					Need help accessing your account?{" "}
					<a
						href="https://wa.me/917356276386?text=Hello%20Bait%20an%20Noor,%20I%20need%20help%20with%20my%20account"
						className="font-semibold text-[#39338b] underline-offset-4 hover:underline"
					>
						Contact the Academy
					</a>
				</p>
			</section>
		</main>
	);
}
