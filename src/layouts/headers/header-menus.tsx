import menu_data from "@/data/menu-data";
import Link from "next/link";

const HeaderMenus = () => {
  return (
    <ul>
      {menu_data.map((menu) => {
        const hasDropdown = !!menu.dropdown_menus && menu.dropdown_menus.length > 0;

        return (
          <li key={menu.id} className={hasDropdown ? "has-dropdown" : undefined}>
            <Link href={menu.link}>{menu.title}</Link>
            {hasDropdown && menu.dropdown_menus && (
              <ul className="tp-submenu submenu">
                {menu.dropdown_menus.map((mm, i) => (
                  <li key={i}>
                    <Link href={mm.link}>{mm.title}</Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        );
      })}
    </ul>
  );
};

export default HeaderMenus;
