import React, { useEffect, useState } from "react";
import { sidenavele } from "../../constants/constants";
import { toast, ToastContainer } from "react-toastify";
import { IoMdLogOut } from "react-icons/io";
import { useNavigate } from "react-router-dom";

import axios from "axios";
import { useForm } from "react-hook-form";

const Sidebar = () => {
  const { register, watch } = useForm();

  const navigate = useNavigate();

  const [workspaceArray, setWorkSpaceArray] = useState([]);
  const [projectArray, setProjectArray] = useState([]);

  const selectedWorkspace = watch("workspace");

  const handleLogout = async () => {
    toast.loading('Logging out...', {theme: 'dark'})
        await axios.get('http://localhost:5000/api/auth/logout').then(() =>{
            localStorage.clear('userCredentials')
            toast.dismiss()
            toast.success('Logged out successfully', {theme: 'dark'})
            setTimeout(() => {
                navigate('/login')
            }, 1500);
        }).catch((error) =>{
            toast.dismiss()
            toast.error(error.response.data.message, {theme: 'dark'})
        })
    }


  useEffect(() => {
    // i am fetching the workspace first
    const fetchWorkspaces = async () => {
      await axios
        .get("http://localhost:5000/api/workspaces")
        .then((workspaceInfo) => {
          setWorkSpaceArray(workspaceInfo.data.workspaces);
        })
        .catch((error) => {
          toast.error(error.message, { theme: "dark" });
        });
    };

    fetchWorkspaces();
  }, []);

  useEffect(() => {
    const fetchProjects = async () => {
      await axios
        .get("http://localhost:5000/api/projects/project/list")
        .then((projectInfo) => {
          const filterredProjects = projectInfo.data.projects.filter(
            (project) => project.workspaceId === selectedWorkspace,
          );
          setProjectArray(filterredProjects);
        });
    };
    if (selectedWorkspace && selectedWorkspace !== "Select workspace") {
      // console.log(selectedWorkspace)
      fetchProjects();
    }
  }, [selectedWorkspace]);

  return (
    <aside className="relative bg-white h-full w-54 border-r border-zinc-300 px-3 py-5">
      <header>
        <h5 className="font-semibold text-lg">Team Sync.</h5>
      </header>

      <section className="my-5">
        <p className="font-semibold text-sm opacity-60">Workspaces</p>
        <select
          {...register("workspace")}
          className="border-2 border-dashed bg-zinc-200 my-4 rounded-lg w-full py-3 px-2 outline-0"
        >
          <option value="select your workspace">Select workspace</option>
          {workspaceArray.map((ele, index) => (
            <option key={index} value={ele._id}>
              {ele.name}
            </option>
          ))}
        </select>
        <ul>
          {sidenavele.map((ele, id) => (
            <li
              key={id}
              className="flex items-center gap-2 my-3 cursor-pointer p-2 hover:bg-zinc-100 rounded-lg"
            >
              <ele.icon className="text-xl" />
              <span className="capitalize text-zinc-700"> {ele.name}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="h-px bg-zinc-400 my-8"></div>

      <section>
        <p className="font-semibold text-sm opacity-60">Projects</p>
        <ul className="mt-5">
          {projectArray.map((ele, id) => (
            <li
              key={id}
              className="my-3 cursor-pointer px-4 py-1 hover:bg-zinc-100 rounded-lg"
            >
              <span className="capitalize font-semibold text-zinc-700 ">
                {" "}
                {ele.name}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex items-center justify-between gap-2 absolute bottom-2 w-[88%]">
        <div className="flex gap-2 items-center">
          <span className="bg-zinc-200 p-2 rounded-full border border-zinc-400">
            RR
          </span>
          <div className="">
            <p>Rohan Ray</p>
            <p>Member</p>
          </div>
        </div>
        <div>
          <p onClick={handleLogout} className="text-2xl text-red-600 cursor-pointer">
            <IoMdLogOut />
          </p>
        </div>
      </section>
      <ToastContainer />
    </aside>
  );
};

export default Sidebar;
