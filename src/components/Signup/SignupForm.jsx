import React, { useState } from "react";
import LoginIcon from "../../assets/LoginIcon.png";
import SearchIcon from "../../assets/SearchIcon.png";
import textalignJustifycenter from "../../assets/textalign-justifycenter.png";

const SignupForm = () => {
  const [formData, setFormData] = useState({
    userType: "화주",
    name: "",
    email: "",
    contact: "",
    company: "",
  });

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleUserTypeChange = (type) => {
    setFormData((prev) => ({
      ...prev,
      userType: type,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <div className="bg-neutral-100 flex flex-row justify-center w-full">
      <div className="bg-variable-collection overflow-hidden w-[1512px] h-[982px] relative">
        <header className="absolute w-[1424px] h-[54px] top-[30px] left-11">
          <img src={SearchIcon} alt="돋보기 아이콘" className="!absolute !w-10 !h-10 !top-[3px] !left-[1232px]" />
          <img
            className="absolute w-10 h-10 top-[3px] left-[1384px]"
            alt="Menu"
            src={textalignJustifycenter}
          />
          <div className="absolute w-[234px] h-[54px] top-0 left-0 bg-[url(/x.png)] bg-cover bg-[50%_50%]" />
          <img src={LoginIcon} alt="로그인 아이콘" className="absolute w-10 h-10 top-[3px] left-[1308px]"
          />
        </header>

        <main className="absolute w-[1389px] h-[1093px] top-[119px] left-[61px] bg-white rounded-[20px] shadow-[4px_4px_30px_#00000040]">
          <h1 className="top-[30px] left-[41px] text-black text-3xl absolute font-extrabold whitespace-nowrap">
            회원 가입
          </h1>

          <form onSubmit={handleSubmit}>
            {/* 선 */}
            <div className="absolute top-[92px] left-[42px] w-[1310px] h-px bg-[#9D9D9D]" />
            <div className="absolute top-[211px] left-[42px] w-[1310px] h-px bg-[#9D9D9D]" />
            <div className="absolute top-[331px] left-[42px] w-[1310px] h-px bg-[#9D9D9D]" />
            <div className="absolute top-[451px] left-[42px] w-[1310px] h-px bg-[#9D9D9D]" />
            <div className="absolute top-[571px] left-[42px] w-[1310px] h-px bg-[#9D9D9D]" />
            <div className="absolute top-[691px] left-[42px] w-[1310px] h-px bg-[#9D9D9D]" />

            {/* 사용자 유형 */}
            <fieldset className="absolute w-[97px] h-6 top-[139px] left-[42px]">
              <legend className="text-[#9d9d9d] text-xl font-extrabold whitespace-nowrap">
                사용자 유형
              </legend>
            </fieldset>

            {/* 사용자 유형 선택 */}
            <div className="top-[139px] left-[318px] text-black text-xl absolute font-extrabold whitespace-nowrap">
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="userType"
                  value="화주"
                  checked={formData.userType === "화주"}
                  onChange={(e) => handleUserTypeChange(e.target.value)}
                  className="sr-only"
                />
                <span className="mr-2">화주</span>
              </label>
            </div>

            <div
              className={`left-[289px] absolute w-[17px] h-[17px] top-36 rounded-full ${
                formData.userType === "화주" ? "bg-main-2" : "bg-variable-collection"
              }`}
            />

            <div className="top-[139px] left-[521px] text-black text-xl absolute font-extrabold whitespace-nowrap">
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="userType"
                  value="포워더"
                  checked={formData.userType === "포워더"}
                  onChange={(e) => handleUserTypeChange(e.target.value)}
                  className="sr-only"
                />
                <span className="mr-2">포워더</span>
              </label>
            </div>

            <div
              className={`left-[492px] absolute w-[17px] h-[17px] top-36 rounded-full ${
                formData.userType === "포워더" ? "bg-main-2" : "bg-variable-collection"
              }`}
            />

            {/* 이름 */}
            <label className="top-[259px] left-[72px] text-[#9d9d9d] text-xl absolute font-extrabold whitespace-nowrap">
              이름
            </label>
            <div className="top-[243px] absolute w-[391px] h-[58px] left-[266px] bg-white rounded-[10px] border border-solid border-main-2">
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                className="absolute top-4 left-4 right-4 font-basic text-black bg-transparent outline-none"
                aria-label="이름"
              />
            </div>

            {/* 이메일 */}
            <label className="top-[379px] left-[63px] text-[#9d9d9d] text-xl absolute font-extrabold whitespace-nowrap">
              이메일
            </label>
            <div className="top-[363px] absolute w-[391px] h-[58px] left-[266px] bg-white rounded-[10px] border border-solid border-main-2">
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className="absolute top-4 left-4 right-4 font-basic text-black bg-transparent outline-none"
                aria-label="이메일"
              />
            </div>

            {/* 연락처 */}
            <label className="top-[499px] left-[63px] text-[#9d9d9d] text-xl absolute font-extrabold whitespace-nowrap">
              연락처
            </label>
            <div className="top-[483px] absolute w-[391px] h-[58px] left-[266px] bg-white rounded-[10px] border border-solid border-main-2">
              <input
                type="tel"
                value={formData.contact}
                onChange={(e) => handleInputChange("contact", e.target.value)}
                className="absolute top-4 left-4 right-4 font-basic text-black bg-transparent outline-none"
                aria-label="연락처"
              />
            </div>

            {/* 회사명 */}
            <label className="top-[619px] left-[63px] text-[#9d9d9d] text-xl absolute font-extrabold whitespace-nowrap">
              회사명
            </label>
            <div className="top-[603px] absolute w-[391px] h-[58px] left-[266px] bg-white rounded-[10px] border border-solid border-main-2">
              <input
                type="text"
                value={formData.company}
                onChange={(e) => handleInputChange("company", e.target.value)}
                className="absolute top-4 left-4 right-4 font-basic text-black bg-transparent outline-none"
                aria-label="회사명"
              />
            </div>

            {/* 제출 버튼 */}
            <button
              type="submit"
              className="all-[unset] box-border absolute w-[207px] h-[79px] top-[745px] left-[1124px] bg-main-2 rounded-[20px] cursor-pointer hover:opacity-90 transition-opacity"
            >
              <span className="all-[unset] box-border absolute top-5 left-12 font-extrabold text-white text-3xl text-center whitespace-nowrap">
                회원가입
              </span>
            </button>
          </form>
        </main>
      </div>
    </div>
  );
};

export default SignupForm;
