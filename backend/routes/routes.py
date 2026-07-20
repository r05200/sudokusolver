from fastapi import APIRouter, Body
from pydantic import BaseModel
from typing import List
from sudoku import sudoku_solver, sudoku_generator, board_list_converter


router = APIRouter()



@router.post('/solve_sudoku')
def solve_sudoku(board: List=Body(), side_l: int=Body()):
    #turns the board str into a list of lists
    board_list = board_list_converter(board)
    solved = sudoku_solver(starting_grid=board_list, side_length=side_l)
    if(not isinstance(solved, str)):
        board_list = board_list_converter(solved)
        return board_list
    return solved

@router.get('/generate_sudoku')
def generate_sudoku(side_l: int, unknown: int):
    print("ran")
    print(side_l)
    print(unknown)
    board_list, solved_list = sudoku_generator(side_l, unknown)
    print("here")
    return {"board": board_list, "solved": solved_list}


