import { Card, CardContent, CardHeader } from "./card";

export function ProductSkeleton() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 pt-3">
            {Array.from({ length: 8 }).map((_, i) => (
                <Card key={i} className="animate-pulse">
                    <CardHeader>
                        <div className="w-full h-[300px] bg-gray-200 rounded-md"></div>
                        <div className="h-4 bg-gray-200 rounded w-1/2 mt-4"></div>
                        <div className="h-6 bg-gray-200 rounded w-3/4 mt-2"></div>
                        <div className="h-4 bg-gray-200 rounded w-1/3 mt-2"></div>
                    </CardHeader>
                    <CardContent>
                        <div className="flex gap-1">
                            {Array.from({ length: 5 }).map((_, j) => (
                                <div key={j} className="w-4 h-4 bg-gray-200 rounded-full"></div>
                            ))}
                        </div>
                        <div className="h-4 bg-gray-200 rounded w-1/4 mt-4"></div>
                    </CardContent>
                    <div className="p-6 pt-0">
                        <div className="h-10 bg-gray-200 rounded w-full"></div>
                    </div>
                </Card>
            ))}
        </div>
    );
}
