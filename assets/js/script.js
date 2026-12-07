async function getData(){

    try{
        // Getting data from content.json
        const jsonData = await fetch('/assets/data/content.json');
        const dataInfo = await jsonData.json();


        // projects data holder

        const projects_holder = document.querySelector('tbody');

        dataInfo.projects.forEach( project_item => {

            const new_table_item = document.createElement('tr');
            new_table_item.innerHTML = `
            <td><img class="smallImg" src="${project_item.logo}" alt="logo">${project_item.project}</td>
            <td><i class="bi bi-person-fill"></i></td>
            <td>${project_item.budget}</td>
            <td><div><h4>${project_item.progress}%</h4><div class="progress" style="height: 4px"><div class="progress-bar" role="progressbar" aria-valuenow="${project_item.progress}" aria-valuemin="0" aria-valuemax="100" style="width:${project_item.progress}%;"></div></div></div></td>
            `;

            projects_holder.appendChild(new_table_item);


        });

        const orders_holder = document.querySelector('.timeline-with-icons');

        dataInfo.orders.forEach( order_item =>{

            const new_list_item = document.createElement('li');
            new_list_item.classList.add("timeline-item");
            new_list_item.innerHTML = `
            <span class="timeline-icon">
                <div><i class="${order_item.order_icon}" style="color:${order_item.color}"></i></div>
            </span>
            <h4 class="h6">${order_item.name}</h4>
            <p>${order_item.date} ${order_item.time}</p>
            `;

            orders_holder.appendChild(new_list_item);
        });

    }
    catch(error){
        console.warn(`Nope: ${error}`);
    }

}
getData();