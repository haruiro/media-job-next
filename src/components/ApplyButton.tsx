
type Props = {
  companyName: string;
  className?: string;
}

const ApplyButton = ({ companyName, className }: Props) => {
  return (
    <a href={`/apply/?company=${encodeURIComponent(companyName)}`}
        className={`btn ${className || ''}`}>
      この会社に応募する
    </a>
  )
}

export default ApplyButton;
