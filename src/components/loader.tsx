interface Loader {
    text?: string;
    textStyle?: string;
    loaderStyle?:
    {
        color?: 'border-t-red-500' | 'border-t-green-500' | 'border-t-pink-400' | 'border-t-yellow-400' ;
        transColor?: 'border-[rgb(0,0,0,0.2)]';
    }
}

const Loader = ({ text = 'loading', textStyle = 'text-gray-500', loaderStyle }: Loader) => {
    const {color = 'border-t-pink-400',transColor='border-[rgb(0,0,0,0.2)]'} = loaderStyle ?? {}
    return (
        <div className={`flex flex-col items-center justify-center gap-3 h-full w-full`}>
            <div
                className={` rounded-full h-15 w-15 border-3 ${transColor} ${color} animate-spin`}
            />

            {text && (
                <p className={`text-sm text-gray-500 font-medium ${textStyle}`}>
                    {text} ...
                </p>
            )}
        </div>
    );
};

export default Loader;
