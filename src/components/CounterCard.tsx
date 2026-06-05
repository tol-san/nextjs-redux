"use client"
import React from 'react'
import {useAppDispatch, useAppSelector} from "@/store/hooks";
import {Card, CardContent, CardFooter, CardHeader, CardTitle} from "@/components/ui/card";
import {Button} from "@/components/ui/button";
import {decrease, increase, reset} from "@/features/countSlice";

export default function CounterCard() {
    const count = useAppSelector((state) => state.count.value)
    const dispatch = useAppDispatch();
    return (
        <div className="w-full max-w-md mx-auto min-h-screen flex items-center">
            <Card>
                <CardHeader>
                    <CardTitle>Counter</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="font-black text-5xl text-center my-6">{count}</div>
                </CardContent>
                <CardFooter>
                    <Button variant="outline"
                            onClick={() => dispatch(decrease())}>Decrease</Button>
                    <Button variant="destructive"
                            onClick={() => dispatch(reset())}>Reset</Button>
                    <Button variant="secondary"
                            onClick={() => dispatch(increase())}>Increase</Button>
                </CardFooter>
            </Card>
        </div>
    )
}
