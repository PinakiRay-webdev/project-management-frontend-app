import React from "react";
import { useForm } from "react-hook-form";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate()

  const handleLogin = async (data) => {
    toast.loading('Logging...', {theme: 'dark'})
    const userData = {
        email: data.email,
        password:data.password
    }
    await axios.post('http://localhost:5000/api/auth/login', userData,{
        headers:{
            'Content-Type' : 'application/json'
        }
    }).then((user) =>{
        toast.dismiss()
        toast.success('Successfully logged in', {theme:'dark'})
        localStorage.setItem('userCredentials', JSON.stringify({
            token : user.data.token
        }))
        setTimeout(() => {
            navigate('/')
        }, 1500);

    }).catch((error) =>{
        toast.dismiss()
        toast.error(error.response.data.message, {theme: 'dark'})
    })
  };

  return (
    <section className="flex justify-center items-center h-screen bg-(--backgroundColor)">
      <div className="bg-white p-5 rounded-lg h-fit w-[20rem] scale-120 shadow-2xl">
        <h3 className="text-xl text-center font-semibold">Welcome Back</h3>
        <p className="text-sm py-2 text-center opacity-60">
          Login with your Email Id
        </p>
        <form onSubmit={handleSubmit(handleLogin)} className="py-4">
          <label className={`text-sm font-semibold ${errors.email && "text-red-600"} `}>{errors.email ? errors.email.message : "Email"}</label> <br />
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
          <label className={`text-sm font-semibold ${errors.password && "text-red-600"} `}>{errors.password ? errors.password.message : "password"}</label> <br />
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
          <p className="text-xs opacity-60 text-right font-bold cursor-pointer py-2">
            Forgot password?
          </p>
          <button className="bg-black text-white w-full py-2 rounded-lg mt-3 cursor-pointer">
            Login
          </button>
        </form>
        <p className="text-sm text-center opacity-60">
          Don't have an account?{" "}
          <span onClick={() =>navigate('/register')} className="underline cursor-pointer">Sign up</span>
        </p>
      </div>
      <ToastContainer/>
    </section>
  );
};

export default Login;
