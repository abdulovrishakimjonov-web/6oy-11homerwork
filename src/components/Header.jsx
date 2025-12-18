import { CloseOutlined, DownOutlined, MenuOutlined } from "@ant-design/icons";
import { Dropdown, Space } from "antd";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const Header = () => {
  const [open, setOpen] = useState(false);
  const items = [
    {
      label: (
        <a target="_blank" rel="noopener noreferrer">
          Uzbek
        </a>
      ),
      key: "0",
    },
    {
      label: (
        <a target="_blank" rel="noopener noreferrer">
          Русский
        </a>
      ),
      key: "1",
    },
  ];
  return (
    <div className="bg-white">
      <div className="w-[90%] max-w-[1200px] m-auto py-5 px-4 items-center flex justify-between max-[1000px]:w-full">
        <Link to={"/"}>
          <h1 className="font1 text-[32px] font-medium text-[#000000]">
            Brit<span className="text-[#8F95A5]">lex</span>
          </h1>
        </Link>
        <div>
          <ul className="max-[700px]:hidden flex items-center gap-10 text-[16px] font-medium font1 text-[#263238]">
            <NavLink
              to={"/"}
              className={({ isActive }) =>
                isActive ? "text-[#000000] font-semibold" : "hover:text-[#000000] transition-colors"
              }
            >
              Home
            </NavLink>
            <NavLink
              to={"/skils"}
              className={({ isActive }) =>
                isActive ? "text-[#000000] font-semibold" : "hover:text-[#000000] transition-colors"
              }
            >
              Skills
            </NavLink>
            <NavLink
              to={"/about"}
              className={({ isActive }) =>
                isActive ? "text-[#000000] font-semibold" : "hover:text-[#000000] transition-colors"
              }
            >
              About Us
            </NavLink>
            <NavLink
              to={"/pring"}
              className={({ isActive }) =>
                isActive ? "text-[#000000] font-semibold" : "hover:text-[#000000] transition-colors"
              }
            >
              Pricing
            </NavLink>
            <NavLink
              to={"/contact"}
              className={({ isActive }) =>
                isActive ? "text-[#000000] font-semibold" : "hover:text-[#000000] transition-colors"
              }
            >
              Contacts
            </NavLink>
          </ul>
        </div>
        <div className="flex items-center gap-5">
          <Dropdown menu={{ items }} trigger={["click"]}>
            <a onClick={(e) => e.preventDefault()} className="text-[#8F95A5] hover:text-[#000000] transition-colors">
              <Space>
                English
                <DownOutlined />
              </Space>
            </a>
          </Dropdown>
          <button onClick={() => setOpen(true)} className="min-[700px]:hidden">
            <MenuOutlined className="!text-black text-2xl" />
          </button>
          <button className="max-[700px]:hidden px-8 py-3 rounded-md border-2 border-[#263238] text-[#263238] font-medium hover:bg-[#263238] hover:text-white transition-all duration-300">
            Let's Talk
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed w-full h-[100vh] bg-white z-10 top-0 p-10 pt-3">
          <div className="relative">
            <button
              onClick={() => setOpen(false)}
              className="absolute top-0 right-0 text-2xl"
            >
              <CloseOutlined />
            </button>
            <div className="pt-10">
              <ul className="flex flex-col pl-10 pr-10 items-center gap-8 text-[17px] font1 text-[#263238]">
                <NavLink
                  onClick={() => setOpen(false)}
                  to={"/"}
                  className={({ isActive }) =>
                    isActive ? "text-[#000000] font-semibold" : ""
                  }
                >
                  Home
                </NavLink>
                <NavLink
                  onClick={() => setOpen(false)}
                  to={"/skils"}
                  className={({ isActive }) =>
                    isActive ? "text-[#000000] font-semibold" : ""
                  }
                >
                  Skills
                </NavLink>
                <NavLink
                  onClick={() => setOpen(false)}
                  to={"/about"}
                  className={({ isActive }) =>
                    isActive ? "text-[#000000] font-semibold" : ""
                  }
                >
                  About Us
                </NavLink>
                <NavLink
                  onClick={() => setOpen(false)}
                  to={"/pring"}
                  className={({ isActive }) =>
                    isActive ? "text-[#000000] font-semibold" : ""
                  }
                >
                  Pricing
                </NavLink>
                <NavLink
                  onClick={() => setOpen(false)}
                  to={"/contact"}
                  className={({ isActive }) =>
                    isActive ? "text-[#000000] font-semibold" : ""
                  }
                >
                  Contacts
                </NavLink>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;