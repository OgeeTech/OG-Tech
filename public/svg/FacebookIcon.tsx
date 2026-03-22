type Props = {
    color?: string
}

const FacebookIcon = ({ color = "#A7D4EE" }: Props) => {
    return (
        <svg 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0,0,256,256" 
            width="20px" 
            height="20px" 
            fillRule="nonzero"
        >
            <g 
                fill={color} 
                fillRule="nonzero" 
                stroke="none" 
                strokeWidth="1" 
                strokeLinecap="butt" 
                strokeLinejoin="miter" 
                strokeMiterlimit="10" 
                strokeDasharray="" 
                strokeDashoffset="0" 
                fontFamily="none" 
                fontWeight="none" 
                fontSize="none" 
                textAnchor="none" 
                style={{ mixBlendMode: "normal" }}
            >
                <g transform="scale(8.53333,8.53333)">
                    <path d="M15,3c-6.627,0 -12,5.373 -12,12c0,6.016 4.432,10.984 10.205,11.852v-8.385h-3.046v-3.467h3.046v-2.642c0,-3.005 1.789,-4.666 4.529,-4.666c1.311,0 2.685,0.234 2.685,0.234v2.953h-1.513c-1.491,0 -1.955,0.925 -1.955,1.874v2.247h3.328l-0.532,3.467h-2.796v8.385c5.773,-0.868 10.205,-5.836 10.205,-11.852c0,-6.627 -5.373,-12 -12,-12z"></path>
                </g>
            </g>
        </svg>
    )
}

export default FacebookIcon;