import { Link, Outlet } from "react-router-dom";
import { createContext, useState } from "react";
import { MdKeyboardArrowDown } from "react-icons/md";

export const Rating = createContext((rating) => {
  return rating;
});
export const Pages = createContext((pages) => {
  return pages;
});
export const Years = createContext((years) => {
  return years;
});

const Listed_Books = () => {
  const [index, setIndex] = useState(0);

  const [rating, setRating] = useState("");
  const [pages, setPages] = useState("");
  const [years, setYears] = useState("");


  return null;
};

export default Listed_Books;
