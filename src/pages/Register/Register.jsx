import React from "react";
import { useForm } from "react-hook-form";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Register = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const handleLogin = async (data) => {
    toast.loading("Logging...", { theme: "dark" });
    const userData = {
      name: data.name,
      email: data.email,
      password: data.password,
      role: data.role,
    };
    await axios
      .post("http://localhost:5000/api/auth/register", userData, {
        headers: {
          "Content-Type": "application/json",
        },
      })
      .then(() => {
        toast.dismiss();
        toast.success("Successfully logged in", { theme: "dark" });
        setTimeout(() => {
          navigate("/login");
        }, 1500);
      })
      .catch((error) => {
        toast.dismiss();
        toast.error(error.response.data.message, { theme: "dark" });
      });
  };

  return (
    <section className="flex justify-center items-center h-screen bg-(--backgroundColor)">
      <div className="bg-white p-5 rounded-lg h-fit w-[20rem] shadow-2xl">
        <h3 className="text-xl text-center font-semibold">Hey There!!</h3>
        <p className="text-sm py-2 text-center opacity-60">
          Register with your Email Id
        </p>
        <form onSubmit={handleSubmit(handleLogin)} className="py-4">
          <label
            className={`text-sm font-semibold ${errors.name && "text-red-600"} `}
          >
            {errors.name ? errors.name.message : "Name"}
          </label>{" "}
          <br />
          <input
            {...register("name", {
              required: {
                value: true,
                message: "Enter your full name",
              },
            })}
            className={`w-full border-2 ${errors.name ? "focus:border-red-600" : "border-zinc-400"} focus:border-black outline-0 py-2 px-3 rounded-lg my-2`}
            type="text"
            placeholder="Jon snow"
          />
          <br />
          <label
            className={`text-sm font-semibold ${errors.email && "text-red-600"} `}
          >
            {errors.email ? errors.email.message : "Email"}
          </label>{" "}
          <br />
          <input
            {...register("email", {
              required: {
                value: true,
                message: "Enter your email ID",
              },
              pattern: {
                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                message: "Enter valid email",
              },
            })}
            className={`w-full border-2 ${errors.email ? "focus:border-red-600" : "border-zinc-400"} focus:border-black outline-0 py-2 px-3 rounded-lg my-2`}
            type="email"
            placeholder="Jon.snow@gmail.com"
          />
          <br />
          <label
            className={`text-sm font-semibold ${errors.password && "text-red-600"} `}
          >
            {errors.password ? errors.password.message : "password"}
          </label>{" "}
          <br />
          <input
            {...register("password", {
              required: {
                value: true,
                message: "Enter your password",
              },
              //   pattern: {
              //     value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
              //     message: "Enter valid password",
              //   },
            })}
            className={`w-full border-2 ${errors.password ? "focus:border-red-600" : "border-zinc-400"} focus:border-black outline-0 py-2 px-3 rounded-lg my-2`}
            type="password"
            placeholder="********"
          />
          <br />
          <label className={`text-sm font-semibold`}>Role</label> <br />
          <select
            {...register("role")}
            className={`w-full border-2 border-zinc-400 outline-0 py-2 px-3 rounded-lg my-2`}
          >
            <option value="admin">member</option>
            <option value="admin">admin</option>
          </select>
          <br />
          <button className="bg-black text-white w-full py-2 rounded-lg mt-3 cursor-pointer">
            Register
          </button>
        </form>
        <p className="text-sm text-center opacity-60">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="underline cursor-pointer"
          >
            Log in
          </span>
        </p>
      </div>
      <ToastContainer />
    </section>
  );
};

export default Register;
