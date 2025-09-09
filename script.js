<!DOCTYPE html>

<html lang="en">

<head>

<meta charset="UTF-8">

<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>Flipping Student ID Card</title>

<style>

    body {

        font-family: Arial, sans-serif;

        background: #f0f0f0;

        display: flex;

        justify-content: center;

        align-items: center;

        height: 100vh;

    }

    /* Container to hold card and enable 3D flip */

    .card-container {

        perspective: 1000px;

    }

    .id-card {

        width: 300px;

        height: 200px;

        position: relative;

        transform-style: preserve-3d;

        transition: transform 0.8s;

        cursor: pointer;

    }

    .card-container:hover .id-card {

        transform: rotateY(180deg);

    }

    /* Common front & back styles */

    .card-side {

        position: absolute;

        width: 100%;

        height: 100%;

        backface-visibility: hidden;

        border-radius: 12px;

        box-shadow: 0 4px 8px rgba(0,0,0,0.2);

        overflow: hidden;

    }

    /* FRONT SIDE */

    .card-front {

        background: white;

        text-align: center;

    }

    .header {

        background: #004080;

        color: white;

        padding: 10px;

    }

    .photo {

        width: 80px;

        height: 80px;

        border-radius: 50%;

        background: #cccccc; /* Placeholder color */

        margin: 10px auto;

        border: 2px solid #004080;

        display: flex;

        justify-content: center;

        align-items: center;

        font-weight: bold;

        color: #004080;

    }

    /* BACK SIDE */

    .card-back {

        background: lightpink;

        transform: rotateY(180deg);

        padding: 20px;

    }

    .card-back h3 {

        text-align: center;

        margin-bottom: 10px;

    }

    .card-back p {

        font-size: 14px;

        margin: 5px 0;

    }

</style>

</head>

<body>

<div class="card-container">

    <div class="id-card" style="left: 10px; top: 21px">

        <!-- Front Side -->

        <div class="card-side card-front" style="left: 2px; top: 0px; height: 192%; width: 92%;">

            <div class="header">

                <h2>Student ID</h2>

            </div>

            <div class="photo">

                SS <!-- Initials instead of photo -->

            </div>

            <h3>S.sanjay</h3>

            <p>Roll No: 24CS51</p>

        </div>

        <!-- Back Side -->

        <div class="card-side card-back" style="left: 295px; top: 2px">

            <h3>Details</h3>

            <p><strong>Course:</strong> B.Sc Computer Science </p>

            <p><strong>Year:</strong> 2nd Year</p>

            <p><strong>Email:</strong> sanjayselvaraj3188@gmail.com</p>

            <p><strong>Phone:</strong> +918148073188 </p>

            <p><strong>Address:</strong> 3/48 School Street, kombakattupudhur, palladam Tirupur_641668</p>

        </div>

    </div>

</div>

</body>

</html>