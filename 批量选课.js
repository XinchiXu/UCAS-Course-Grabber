const course_info = [
    { code: "180080025200M1001H", degree: true },
    { code: "180080025200M1002H", degree: false },
    { code: "0", name: "Python统计分析", degree: true },
]

function course_grabber() {
    var course_num = 0;
    document.querySelector("#courseinfo").querySelectorAll("tr").forEach(tr => {
        course_info.forEach(course => {
            if (tr.querySelectorAll("td")[3].textContent === course.code || (course.code === "0" && tr.querySelectorAll("td")[4].textContent === course.name)) {
                tr.querySelectorAll("td")[0].querySelector("input")?.click();
                !course.degree || tr.querySelectorAll("td")[1].querySelector("input")?.click();
                course_num += 1;
                return;
            }
        });
        if (course_num === course_info.length) return;
    });
}

course_grabber();