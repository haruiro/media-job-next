import { Fragment } from "react";
import Link from "next/link";

type BreadcrumbProps = {
  items: { label: string; href?: string }[];
}

const Breadcrumb = ({ items }: BreadcrumbProps ) => {
  return (
    <div className="breadcrumb">
      <div className="breadcrumb__inner">
        <Link href="/">Top</Link>
        {items.map((item) => (
          <Fragment key={item.label}>
          <span className="breadcrumb__sep">＞</span>
          {item.href ? (
            <Link href={item.href}>{item.label}</Link>
          ) : (
            <span>{item.label}</span>
          )}
          </Fragment>
      ))}
      </div>
    </div>
  )
}

export default Breadcrumb;
