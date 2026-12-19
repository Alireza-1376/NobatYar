import CommentList from "./CommentList";
import useGetAllComments from "./useGetAllComments";

function Comments() {
    const { comments } = useGetAllComments()

    return (
        <div dir="rtl" className="space-y-4 sm:space-y-6">

            {/* Page Header */}
            <div>
                <h1 className="text-lg sm:text-2xl font-bold text-gray-800">
                    مدیریت نظرات
                </h1>
            </div>

            {/* User List */}
            <CommentList comments={comments}/>

            {/* {pagination && users.length > 0 && pagination.totalPages > 1 && (
                <PaginationBtns
                    currentPage={pagination.currentPage}
                    lastPage={pagination.totalPages}
                />
            )} */}





        </div>
    )
}

export default Comments;