
export const InfoIcon = ({color, width, height}) => {

    return (
        <svg xmlns="http://www.w3.org/2000/svg" width={width} height={height} viewBox="0 0 24 24">
            <g fill="none" stroke={color} strokeWidth="1.5">
            <circle cx="12" cy="12" r="10" className="svg-info-1"></circle>
            <path strokeLinecap="round" d="M12 7v6m0 3.5v.5" className="svg-info-2"></path></g>
        </svg>
    )
}