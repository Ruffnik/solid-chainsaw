const DelayMilliseconds = 1000;
const Terminal = document.getElementById("Terminal");

const STRAIGHT = '|';
const RISING = '\\';
const FALLING = '/';
const EMPTY = '.';

var LastValue;
// var LastCols;

async function Main()
{
    // window.onresize = () => { Resize(); };
    LastValue = PRNG(1, Terminal.cols);
    // LastCols = GetCols;
    // Resize();

    while (true)
    {
        await Sleep(DelayMilliseconds);
        DrawGauge(GetValue());
    }
}

//#region Business logic

function DrawGauge(Value)
{
    Write(STRAIGHT);
    for (let col = 2; col < Terminal.cols; col++)
    {
        if (col == Value)
        {
            DrawValue(Value);
        }
        else
        {
            Write(EMPTY);
        }
    }
    WriteLine(STRAIGHT);
}

function DrawValue(Value)
{
        if (Value > LastValue)
        {
            Write(RISING);
        }
        else if (Value < LastValue)
        {
            Write(FALLING);
        }
        else
        {
            Write(STRAIGHT);
        }

    LastValue = Value;
}

function GetValue()
{
    switch (PRNG(-1, 1))
    {
        case -1:
                if (LastValue > 1)
                {
                    return LastValue - 1;
                }
                else
                {
                    return LastValue + 1;
                }
        case 0:
                return LastValue;
        case 1:
                if (LastValue < Terminal.cols)
                {
                    return LastValue + 1;
                }
                else
                {
                    return LastValue - 1;
                }
    }
}

//#endregion

//#region Utilities

function WriteLine(text)
{
    Write(text + "\n");
}

function Write(text)
{
    Terminal.value += text;
    Terminal.scrollTop = Terminal.scrollHeight;
}

function Sleep(ms)
{
    return new Promise(resolve => setTimeout(resolve, ms));
}

function PRNG(Min, Max)
{
    return Math.floor(Math.random() * (Max - Min + 1) ) + Min;
}

//#endregion

// function Resize()
// {
//     var NewCols = GetCols();
//     Terminal.cols = NewCols;
//     LastValue = ScaleValue(LastValue, 1, LastCols, 1, NewCols);
//     LastCols = NewCols;
//     DoRowsAndMaybeHeight();
// }

// function GetCols()
// {
//     // TODO:
//     // Get number of columns that fit in the current width of Terminal.
//     // Fact stands, .clientWidth and .cols aren't the same!
// }

// function DoRowsAndMaybeHeight()
    // {
    //     // TODO:
    //     // Adjust Terminal.rows and maybe Terminal.height to fit current window size.
    // }

// function ScaleValue(Value, OldMin, OldMax, NewMin, NewMax)
// {
//     return (Value + NewMin - OldMin) * (NewMax - NewMin) / (OldMax - OldMin) + 1;
// }

Main();