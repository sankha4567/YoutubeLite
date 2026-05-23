const commentsData = [
  {
    name: "Sankha Subhra Moitra",
    text: "Lorem ipsum kydekd sdcsc weeftbjgkbs1",
    replies: [
      {
        name: " Pandeyji",
        text: "Lorem ipsum kydekd sdcsc weeftbjgkbs99",
        replies: [],
      },
    ],
  },
  {
    name: "Legend",
    text: "Jnina tw ree...!",
    replies: [
      {
        name: " Sandy Legend ",
        text: "Out of Syallabus!",
        replies: [],
      },
    ],
  },
  {
    name: "Chiku Kohli",
    text: "Comeonnnnn!!!.....",
    replies: [],
  },
  {
    name: "Poonam Dutta",
    text: "Lorem ipsum kydekd sdcsc weeftbjgkbs4",
    replies: [
      {
        name: "Akash Saha",
        text: "Lorem ipsum kydekd sdcsc weeftbjgsan1",
        replies: [
          {
            name: "Sandy Legend",
            text: "Lorem ipsum kydekd sdcsc weeftbjgkbs6san2",
            replies: [],
          },
          {
            name: "Biswajit Patra",
            text: "Lorem ipsum kydekd sdcsc weeftbjgkbs7san3",
            replies: [
              {
                name: "Akash Pal",
                text: "Lorem ipsum kydekd sdcsc weeftbjgkbs8san4",
                replies: [],
              },
            ],
          },
          {
            name: "Sankha Moitra",
            text: "Lorem ipsum kydekd sdcsc weeftbjgkbs9san5",
            replies: [],
          },
        ],
      },
      {
        name: "Akash Roy",
        text: "Lorem ipsum kydekd sdcsc weeftbjgkbs10san5=6",
        replies: [],
      },
    ],
  },
  {
    name:"san",
    text:"shiv",
    replies:[
      {
       name:"subhra",
       text:"ram",
       replies:[]
      },
      {
        name:"Moitra",
       text:"parvati",
       replies:[{
        name:"Kashyap",
       text:"Rishi",
       replies:[]
       }]
      }
    ]
  }
];
// eslint-disable-next-line react/prop-types
const Comment = ({ data }) => {
  // eslint-disable-next-line react/prop-types
  const { name, text } = data;
  return (
    <div className="flex items-start gap-3 p-3 rounded-xl my-2 comment">
      <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 border border-[var(--border-color)]">
        <img
          alt="user"
          src="https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png"
          className="w-full h-full object-cover"
        />
      </div>
      <div>
        <p className="font-semibold text-sm">{name}</p>
        <p className="text-sm mt-0.5 opacity-80">{text}</p>
      </div>
    </div>
  );
};
// eslint-disable-next-line react/prop-types
const CommentList = ({ comments }) => {
  return (
    <>
      {comments?.map((comment, index) => (
        <div key={index}>
          <Comment data={comment} />
          {comment.replies?.length > 0 && (
            <div className="pl-4 ml-5 my-1 replies">
              <CommentList comments={comment.replies} />
            </div>
          )}
        </div>
      ))}
    </>
  );
};

const Commentscontainer = () => {
  return (
    <div className="m-5 p-4 rounded-2xl" style={{ backgroundColor: "var(--card-bg)", color: "var(--text-color)" }}>
      <h1 className="text-xl font-bold mb-4">Comments</h1>
      <CommentList comments={commentsData} />
    </div>
  );
};

export default Commentscontainer;
